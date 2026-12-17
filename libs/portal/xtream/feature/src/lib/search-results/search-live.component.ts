import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { UnifiedLiveTabComponent } from '@iptvnator/portal/shared/ui';
import { UnifiedFavoritesDataService } from '@iptvnator/portal/shared/data-access';
import { buildCollectionUid, buildXtreamCollectionUid, type UnifiedCollectionItem } from '@iptvnator/portal/shared/util';
import { type GlobalSearchResult, isM3uGlobalSearchResult } from '@iptvnator/shared/interfaces';
import type { GlobalSearchCard } from './global-search-results';

function liveItem(row: GlobalSearchResult): UnifiedCollectionItem {
    const common = {
        name: row.title, playlistId: row.playlist_id, playlistName: row.playlist_name,
        contentType: 'live' as const, logo: row.poster_url,
    };
    if (isM3uGlobalSearchResult(row)) {
        return {
            ...common, sourceType: 'm3u',
            uid: buildCollectionUid('m3u', row.playlist_id, row.stream_url.trim() || row.channel_id),
            streamUrl: row.stream_url, channelId: row.channel_id, radio: row.radio,
            m3uChannel: row.channel, tvgId: row.channel.tvg?.id || row.channel.tvg?.name || row.title,
        };
    }
    return {
        ...common, sourceType: 'xtream',
        uid: buildXtreamCollectionUid(row.playlist_id, 'live', row.xtream_id),
        xtreamId: row.xtream_id, contentId: typeof row.id === 'number' ? row.id : undefined,
        categoryId: row.category_id, tvgId: String(row.xtream_id), epgChannelId: row.epg_channel_id,
        tvArchive: row.tv_archive, tvArchiveDuration: row.tv_archive_duration,
    };
}

@Component({
    selector: 'app-search-live',
    imports: [UnifiedLiveTabComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (channels().length) {
            <app-unified-live-tab [items]="channels()" mode="recent"
                [favoriteUids]="uids()" (favoriteToggled)="toggle($event)" />
        }
    `,
    styles: [':host { display:block; min-width:0 } app-unified-live-tab { height:clamp(320px, 62vh, 960px) }'],
})
export class SearchLiveComponent {
    readonly rows = input.required<readonly GlobalSearchCard[]>();
    readonly channels = computed(() => this.rows().filter(row => row.type === 'live')
        .map(row => liveItem(row as GlobalSearchResult)));
    private readonly data = inject(UnifiedFavoritesDataService);
    private readonly membership = signal(new Map<string, UnifiedCollectionItem>());
    readonly uids = computed(() => new Set(this.membership().keys()));
    private version = 0;
    private ready = false;
    private busy = false;

    constructor() {
        effect(() => { void this.load(this.channels()[0]); });
    }

    private async load(first?: UnifiedCollectionItem): Promise<void> {
        const version = ++this.version;
        this.ready = false;
        this.membership.set(new Map());
        if (!first) return;
        try {
            const items = await this.data.getPlaylistFavoritesForMembership(first.playlistId, first.sourceType);
            if (version !== this.version) return;
            this.membership.set(new Map(items.map(item => [item.uid, item])));
            this.ready = true;
        } catch {
            // An unreadable playlist must never be treated as an empty one.
        }
    }

    async toggle(item: UnifiedCollectionItem): Promise<void> {
        if (this.busy || !this.ready || item.playlistId !== this.channels()[0]?.playlistId) return;
        this.busy = true;
        const version = this.version;
        try {
            const existing = this.membership().get(item.uid);
            if (existing) await this.data.removeFavorite(existing);
            else await this.data.addFavorite(item);
        } finally {
            if (this.version === version) await this.load(item);
            this.busy = false;
        }
    }
}
