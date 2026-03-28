 SSR vs CSR - Comparison

 Overview

This project compares two rendering approaches: Server-Side Rendering (SSR) and Client-Side Rendering (CSR). Both pages display the same recipe content with the same styling, but they differ in how and when the content appears in the browser.

In `ssr.html`, all the content is written directly in the HTML file. In `csr.html`, the HTML file is mostly empty and JavaScript builds the content after the page loads.


Performance

Time to First Visible Content

With SSR, the browser receives the full HTML right away. As soon as the HTML and CSS are loaded, the user can see the recipes on the screen. There is no waiting for JavaScript.

With CSR, the browser first loads an almost empty HTML file. Then it downloads and runs the JavaScript file, which creates all the content and adds it to the page. This means there is a small delay before anything shows up.

Perceived Loading Speed

SSR feels faster because the content is there immediately. The user does not see a blank page at any point.

CSR can feel slower, especially on a bad internet connection or an older device. The user might see a blank white screen for a moment before the JavaScript finishes running and the recipes appear.

JavaScript Execution Impact

SSR does not need JavaScript to display the page content. The HTML already has everything.

CSR depends completely on JavaScript. The browser has to download, parse, and execute the script before any content is visible. If the JavaScript file is large or the device is slow, this takes longer.

SEO

Content in the Initial HTML

In the SSR version, all the recipe titles, descriptions, and ingredients are present in the HTML source code. A search engine can read everything right away.

In the CSR version, the initial HTML only contains an empty `<div id="app"></div>`. The actual content does not exist in the HTML until JavaScript runs.

How Search Engines Interpret Each Page

Search engine crawlers read the HTML of a page to understand what it is about. With SSR, the crawler sees all the content immediately and can index it without any problems.

With CSR, the crawler would need to execute JavaScript to see the content. While Google's crawler can do this, not all search engines handle JavaScript well. This means the CSR page might not get indexed properly.

Metadata Visibility

Both pages have a `<title>` tag and a `<meta name="description">` tag in the `<head>`, so basic metadata is available in both versions. However, the actual page content (which also matters for SEO) is only in the HTML source for the SSR version.

 User Experience

Blank Screen vs Immediate Content

With SSR, the user sees the full page as soon as the HTML loads. There is no blank screen or loading state.

With CSR, there is a brief moment where the page is empty before JavaScript renders the content. On a fast connection this is barely noticeable, but on a slow connection it could be a few seconds of nothing.

### Dependency on JavaScript

The SSR page works completely without JavaScript. If a user has JavaScript disabled in their browser, they can still see all the recipes and navigate the page.

The CSR page needs JavaScript to work. Without it, the page stays empty because the `<div id="app"></div>` never gets filled with content.

Reliability if JavaScript Fails or is Slow

If JavaScript fails to load (maybe the file is blocked or there is a network error), the SSR page is not affected at all. The content is already in the HTML.

For the CSR page, if the JavaScript file fails to load, the user sees a completely blank page with no content. The page is broken without the script.

 Summary

| Aspect | SSR | CSR |
| First visible content | Immediate | Delayed (waits for JS) |
| Perceived speed | Fast | Can feel slower |
| JavaScript needed | No | Yes |
| SEO friendly | Yes | Harder for crawlers |
| Works without JS | Yes | No |
| If JS fails | Content still visible | Page is empty |
