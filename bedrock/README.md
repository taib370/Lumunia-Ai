# Lumunia Bedrock addons

The Lumunia app reads `index.json` in this folder and shows the addons in the **Bedrock Addons** page.
Add an addon by adding one block to the list, then commit. No app update is needed.

Example (put it inside the `addons` list, and separate blocks with commas):

```json
{
  "name": "Dragon Pack",
  "author": "SomeCreator",
  "description": "Adds three new dragons to the game.",
  "image": "https://example.com/dragon-pack.png",
  "download": "https://example.com/files/DragonPack.mcaddon",
  "page": "https://example.com/dragon-pack"
}
```

- `download` must be a direct https link to a `.mcaddon`, `.mcpack`, `.mcworld` or `.mctemplate` file.
- `image` is a small preview picture (https). It is optional.
- Only list files you made yourself, or files whose creators allow sharing them.
