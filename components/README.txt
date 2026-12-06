Shared components
================

These four files are the pieces used on every page. Edit the HTML inside
the string, save, and refresh:

  header.js         masthead (flag, wordmark, search) and the top link bar
  sidebar-left.js   Quick Links
  sidebar-right.js  Resolvers, Hosts, Gateways, Registrars, Resources
  footer.js         site footer

They are scripts, not plain HTML files, on purpose. A page opened from disk
(file://) is not allowed to read other local HTML files, which is why the
earlier version showed "Could not load components/....html". A script tag
is allowed, so each component is a small script that holds its HTML.

Paths inside a component (images/, *.html) are relative to the site root,
the folder with index.html.
