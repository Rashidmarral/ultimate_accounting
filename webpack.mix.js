const mix = require('laravel-mix');
require('laravel-mix-merge-manifest');
const fs = require('fs');
const rtlcss = require('rtlcss');

/*
 * NOTE: This root build config was reconstructed for the repo — the original
 * package.json / webpack.mix.js were not part of the upload. The per-module
 * webpack.mix.js files (Modules/*) were used as the reference pattern for
 * conventions (laravel-mix + laravel-mix-merge-manifest). The public/css/
 * bundle boundaries (app.css vs vendor.css) are a best-effort split based on
 * what resources/sass/app.scss imports vs. the third-party CSS shipped under
 * resources/plugins — verify visually against your original site and adjust
 * the file lists below if anything looks different.
 */

mix.setPublicPath('public').mergeManifest();

/*
 * public/js/vendor.js (already committed, not part of this build) loads its
 * own jQuery and attaches plugins to it (select2, datepicker, daterangepicker,
 * popover, tooltip, DataTables buttons, ...) via the window.jQuery/$ globals.
 * Without this, app.js's own `require('jquery')` bundles a second, plugin-less
 * jQuery instance and overwrites those globals, silently breaking every
 * jQuery-plugin-based widget on the page. Externalizing jquery makes app.js
 * reuse the same instance vendor.js already set up instead.
 */
mix.webpackConfig({
    externals: {
        jquery: 'jQuery',
    },
});

/*
 * NOTE for whoever next touches resources/js/app.js: building it with this
 * config currently produces a ~2.85MB minified bundle, vs. the ~100KB
 * public/js/app.js already committed in the repo. That's because
 * resources/js/bootstrap.js pulls in tinymce, highcharts and jkanban in
 * full — the original build likely externalized/lazy-loaded those rather
 * than inlining them into the main bundle. Until that's sorted out, don't
 * blindly `npm run production` and commit the result — it'll 30x the JS
 * payload on every page load. This design-focused pass only rebuilt CSS
 * (app.css/vendor.css/tailwind/app.css/rtl.css); public/js/app.js was left
 * as originally committed.
 */

/*
 * Tailwind is built separately via the Tailwind CLI (see the "tailwind"
 * npm script) rather than through mix.postCss() — laravel-mix 4's bundled
 * postcss-loader is pinned to PostCSS 7, which is incompatible with
 * Tailwind 3 (requires PostCSS 8). Running the Tailwind CLI directly avoids
 * that conflict entirely.
 */

mix.js('resources/js/app.js', 'public/js/app.js')
    .sass('resources/sass/app.scss', 'public/css/app.css')
    .styles(
        [
            'resources/plugins/bootstrap/css/bootstrap.min.css',
            'resources/plugins/AdminLTE/css/AdminLTE.min.css',
            'resources/plugins/AdminLTE/css/skins/_all-skins.min.css',
            'resources/plugins/AdminLTE/plugins/select2/select2.min.css',
            'resources/plugins/AdminLTE/plugins/DataTables/datatables.min.css',
            'resources/plugins/AdminLTE/plugins/daterangepicker/daterangepicker.css',
            'resources/plugins/AdminLTE/plugins/timepicker/bootstrap-timepicker.min.css',
            'resources/plugins/AdminLTE/plugins/datepicker/bootstrap-datepicker.min.css',
            'resources/plugins/AdminLTE/plugins/jvectormap/jquery-jvectormap-1.2.2.css',
            'resources/plugins/AdminLTE/plugins/pace/pace.min.css',
            'resources/plugins/AdminLTE/plugins/bootstrap-wysihtml5/bootstrap3-wysihtml5.min.css',
            'resources/plugins/bootstrap-colorpicker/bootstrap-colorpicker.min.css',
            'resources/plugins/bootstrap-datetimepicker/bootstrap-datetimepicker.min.css',
            'resources/plugins/bootstrap-fileinput/fileinput.min.css',
            'resources/plugins/bootstrap-tour/bootstrap-tour.min.css',
            'resources/plugins/jquery-ui/jquery-ui.min.css',
            'resources/plugins/jquery-ui/jquery-ui.theme.min.css',
            'resources/plugins/jquery.steps/jquery.steps.css',
            'resources/plugins/gridstack/gridstack.min.css',
            'resources/plugins/css-toggle-switch/toggle-switch.css',
            'resources/plugins/dropzone/dropzone.min.css',
            'resources/plugins/ionicons/css/ionicons.min.css',
            'resources/plugins/toastr/toastr.min.css',
            'resources/plugins/jKanban/jKanbanBoard.css',
            'resources/plugins/fullcalendar/fullcalendar.min.css',
            'resources/plugins/calculator/calculator.css',
            'resources/plugins/custom.css',
        ],
        'public/css/vendor.css'
    );

// Best-effort RTL stylesheet, auto-flipped from the compiled app.css since no
// source rtl.scss shipped with the upload.
mix.then(() => {
    const appCssPath = 'public/css/app.css';
    if (fs.existsSync(appCssPath)) {
        const css = fs.readFileSync(appCssPath, 'utf8');
        fs.writeFileSync('public/css/rtl.css', rtlcss.process(css));
    }
});

if (mix.inProduction()) {
    mix.version();
}
