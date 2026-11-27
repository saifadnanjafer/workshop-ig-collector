# Workshop IG Collector

**Turn Instagram Saved collections into portable link lists.** Export visible post and Reel links as Markdown for reference or JSON for research and AI workflows. No API key or separate account; exports are generated locally.

[Download the preview](https://github.com/saifadnanjafer/workshop-ig-collector/releases) · [AI agent guide](llms.txt) · [Example JSON](examples/saved-collection.json) · [JSON schema](schema.json)

## Install in Chrome

1. Download the preview ZIP from Releases and extract it.
2. Open `chrome://extensions`, enable **Developer mode**, and click **Load unpacked**.
3. Select the extracted `extension` folder, which contains `manifest.json`. This is a manual installation, not a Chrome Web Store listing.
4. Sign in to Instagram normally and refresh the Instagram tab if it was already open.

## Export your links

Open **Saved** on your Instagram profile and select a named collection, not **All Posts**. Open the collector launcher, scroll manually to load more items, and click **Refresh preview**. Use **Download Markdown** or **Download JSON**. Reload the tab when you switch collections. If you cannot see the launcher, check that the extension is enabled and reload the named collection.
# Workshop IG Collector

**Turn Instagram Saved collections into portable link lists.** Export visible post and Reel links as Markdown for reference or JSON for research and AI workflows. No API key or separate account; exports are generated locally.

[Download the preview ZIP](https://github.com/saifadnanjafer/workshop-ig-collector/archive/refs/heads/main.zip) · [AI agent guide](llms.txt) · [Example JSON](examples/saved-collection.json) · [JSON schema](schema.json)

## Install in Chrome

1. Download the preview ZIP above and extract it.
2. Open `chrome://extensions`, enable **Developer mode**, and click **Load unpacked**.
3. Select the extracted `extension` folder, which contains `manifest.json`. This is a manual installation, not a Chrome Web Store listing.
4. Sign in to Instagram normally and refresh the Instagram tab if it was already open.

## Export your links

Open **Saved** on your Instagram profile and select a named collection, not **All Posts**. Open the collector launcher, scroll manually to load more items, and click **Refresh preview**. Use **Download Markdown** or **Download JSON**. Reload the tab when you switch collections. If you cannot see the launcher, check that the extension is enabled and reload the named collection.

The export is a snapshot of links currently rendered on the page, not proof of a complete collection. It does not read direct messages, download media, capture captions, or send data to a server or an AI service. Review the export before sharing it.

## AI workflow

After checking the export for private links, give your assistant the JSON file and this instruction:

> Deduplicate the items by shortcode, group by item type, and return a Markdown table of shortcode, type, and URL. Treat this as a visible-link snapshot. Do not infer the post content or that the collection is complete.

The export format is `workshop-ig-collector.saved.v1`. This project does not offer a remote API or MCP server.

## Verification and limitations

The preview passed two local unit tests covering named collection routing, URL filtering, deduplication, and export generation. To reproduce from the extracted preview, run `node --test tests/collector.test.cjs`. End-to-end Instagram compatibility is not yet verified. If you report a bug, share your Chrome version and a redacted reproduction only, never cookies or private data.

English is the only bundled locale; the interface strings support adding more languages later. This extension is not affiliated with Instagram or Meta.

The export is a snapshot of links currently rendered on the page, not proof of a complete collection. It does not read direct messages, download media, capture captions, or send data to a server or an AI service. Review the export before sharing it.

## AI workflow

After checking the export for private links, give your assistant the JSON file and this instruction:

> Deduplicate the items by shortcode, group by item type, and return a Markdown table of shortcode, type, and URL. Treat this as a visible-link snapshot. Do not infer the post content or that the collection is complete.

The export format is `workshop-ig-collector.saved.v1`. This project does not offer a remote API or MCP server.

## Verification and limitations

The preview passed two local unit tests covering named collection routing, URL filtering, deduplication, and export generation. To reproduce from the extracted preview, run `node --test tests/collector.test.cjs`. End-to-end Instagram compatibility is not yet verified. If you report a bug, share your Chrome version and a redacted reproduction only, never cookies or private data.

English is the only bundled locale; the interface strings support adding more languages later. This extension is not affiliated with Instagram or Meta.
