// Shared behavior for every page: the "Site Info" window (Now, Appearance, Credits)
// and the light/dark theme switch inside it.
// The window is built here so there is one copy to edit instead of one per page.
(function () {
    var root = document.documentElement;
    // Site root, worked out from this script's own URL so links resolve from
    // projects/ and from the /~mpig/ mirror as well as from the main domain.
    var base = new URL('..', document.currentScript.src).href;

    var siteInfo = `
<div class="modal fade" id="siteInfoModal" tabindex="-1" aria-labelledby="siteInfoLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h2 class="modal-title h5" id="siteInfoLabel">Site Info</h2>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <section class="info-section">
                    <h3>Appearance</h3>
                    <div class="form-check form-switch">
                        <input class="form-check-input" type="checkbox" role="switch" id="themeSwitch">
                        <label class="form-check-label" for="themeSwitch">Dark mode</label>
                    </div>
                </section>
                <section class="info-section">
                    <h3>Credits</h3>
                    <ul class="mb-0">
                        <li>LinkedIn icon: <a href="https://www.pngfind.com/mpng/TbwhJT_linkedin-icon-vector-png-linkedin-circle-logo-transparent/" target="_blank">pngfind.com</a></li>
                        <li>GitHub icon: <a href="https://www.shareicon.net/github-852448" target="_blank">shareicon.net</a></li>
                        <li>Resume icon: <a href="https://icon-library.com/icon/resume-icon-png-24.html" target="_blank">icon-library.com</a></li>
                        <li>Makes use of the Particles.js library for effects.</li>
                        <li>Style loosely inspired by the Spring 2025 version of the <a href="https://www.cis.upenn.edu/~cis110/25sp/py/index.html" target="_blank">CIS 1100</a> website, of which I was a contributor.</li>
                    </ul>
                </section>
            </div>
        </div>
    </div>
</div>`;

    document.body.insertAdjacentHTML('beforeend', siteInfo);
    document.querySelector('.footer .container').insertAdjacentHTML('beforeend',
        '<button type="button" class="site-info-link" data-bs-toggle="modal" data-bs-target="#siteInfoModal">Info</button>');

    var themeSwitch = document.getElementById('themeSwitch');
    themeSwitch.checked = root.getAttribute('data-theme') === 'dark';
    themeSwitch.addEventListener('change', function () {
        var theme = themeSwitch.checked ? 'dark' : 'light';
        root.setAttribute('data-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked: theme just won't persist */ }
    });
})();
