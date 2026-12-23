<h1 align="center">
  SpeechNinja
</h1>

<h3 align="center">
  Type to Speak
</h3>

<p align="center">
  A fast light weight online text-to-speech tool for live conversations using synthesized voice.
  <br/>
  <b>Published on <a href="https://speechninja.co">speechninja.co</a></b> via Github pages. The published folder content is the 'docs' folder in this project. When commits are pushed to Github - then Github takes the 'docs' folder as the contents of the site.
</p>

This website is built on 2 parts - that have to be generated separately and then combined prior pushing changes to github.

(1) Website wrapper based on [doks.netlify.app](https://doks.netlify.app/)
(2) Tha app itself - which its source is in a different project - named 'Speechninja2'.

## How to develop:

1. Develop the site wrapper here. Run `npm start` to test.
2. Develop the app itself on Speechninja2 project. Test there.

# How to build & publish?

The built app lives in `static/player`. Hugo copies it to `docs/player` as it is, and has no page of its own there.
`layouts/sitemap.xml` lists /player/ by hand, because it is not a Hugo page.

**A new version of the app:** in the app's project (`subprojects/speechninja-player-web` in ttsreader-player-i18n) run
`tools/publish-to-website.sh <path to this repository>`. It tests and builds the app, replaces `static/player`,
rebuilds this site and checks the result. Then commit here and push `main`.

**A change to the site wrapper only:** build with `node_modules/.bin/hugo/hugo --gc --minify`, then commit and push `main`.

Github takes the updated content in `docs` to the site about a minute after the push.


