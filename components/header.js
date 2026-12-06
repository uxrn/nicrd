/* RDNIC component: header
   Edit the HTML inside the string below. This file is a script so it
   loads when you open index.html from disk in Firefox. */
window.RDNIC_PARTS = window.RDNIC_PARTS || {};
window.RDNIC_PARTS["header"] = `
<header class="mast">
<img class="flag" src="images/flag-rhodesia.jpg" width="168" height="84" alt="Flag of Rhodesia (1968–1979): green, white and green, with the coat of arms in the white stripe.">
<div>
<p class="wordmark">RDNIC</p>
<p class="tag">.rd Network Information Centre</p>
<p class="tagline">Rhodesia ccTLD · powered by HNS</p>
</div>
<div class="mast-search">
<form class="search-form" action="registration.html" method="get" role="search">

<span class="search-row">
<input id="mast-search" name="q" type="search" placeholder="Search .rd" aria-label="Search for a name" autocapitalize="off" autocorrect="off" spellcheck="false">
<button type="submit">Search</button>
</span>
</form>
</div>
</header>
<nav class="toplinks" aria-label="Primary">
<a href="index.html">Home</a><span class="sep">|</span><a href="registration.html">Register</a><span class="sep">|</span><a href="cheapest.html">Cheapest ccTLDs</a><span class="sep">|</span><a href="use-cases.html">Use cases</a><span class="sep">|</span><a href="handshake.html">Handshake</a><span class="sep">|</span><a href="make-a-website.html">Make a site</a><span class="sep">|</span><a href="access.html">Access</a><span class="sep">|</span><a href="faq.html">FAQ</a><span class="sep">|</span><a href="contact.html">Contact</a>
</nav>
`;
