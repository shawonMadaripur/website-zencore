{
    "name": "ZenCore Website Theme",
    "category": "Website/Theme",
    "version": "19.0.1.0.0",
    "author": "ZenCore Solutions Limited",
    "license": "LGPL-3",

    "depends": [
        "website",
    ],

    "data": [
        "data/presets.xml",

        # Layout
        "views/layout/header.xml",
        "views/layout/footer.xml",

        # Snippet options & registration
        "views/snippets/options.xml",
        #"views/snippets/service_card_options.xml",
        "views/snippets/settings.xml",

        # Snippets
        "views/snippets/hero/s_hypersonic_hero.xml",
        "views/snippets/benefits/s_hypersonic_benefits.xml",
        "views/snippets/partners/s_hypersonic_partners.xml",
        "views/snippets/process/s_hypersonic_process.xml",
        "views/layout/whatsapp_widget.xml",
        "views/snippets/cta/s_hypersonic_cta.xml",
        "views/snippets/value_carousel/s_hypersonic_value_carousel.xml",
        "views/snippets/stats/s_hypersonic_stats.xml",
        "views/snippets/hero/s_hypersonic_hero_v2.xml",
        "views/snippets/services/s_hypersonic_services.xml",
        "views/snippets/implementation/s_hypersonic_implementation.xml",
        "views/snippets/approach/s_hypersonic_approach.xml",
        "views/snippets/title/s_title_split.xml",
        "views/snippets/carousel/s_hypersonic_dynamic_carousel.xml",
        #"views/snippets/integrations/s_hypersonic_integrations.xml",
    ],

    "assets": {
        # Theme variables
        "web._assets_primary_variables": [
            "website_zencore/static/src/scss/primary_variables.scss",
        ],

        # Bootstrap overrides (must be prepended)
        "web._assets_frontend_helpers": [
            (
                "prepend",
                "website_zencore/static/src/scss/bootstrap_overridden.scss",
            ),
        ],

        # Frontend assets
        "web.assets_frontend": [
            # Global theme styles
            "website_zencore/static/src/scss/theme.scss",

            # Hero snippet styles
            "website_zencore/static/src/snippets/hero/001.scss",
            "website_zencore/static/src/snippets/hero/002.scss",

            # Benefits snippet styles
            "website_zencore/static/src/snippets/benefits/001.scss",

            # Partners (NEW)
            "website_zencore/static/src/snippets/partners/001.scss",
            "website_zencore/static/src/js/hypersonic_partners.js",
            "website_zencore/static/src/snippets/process/001.scss",
            "website_zencore/static/src/snippets/whatsapp/001.scss",
            "website_zencore/static/src/snippets/cta/001.scss",
            "website_zencore/static/src/snippets/stats/001.scss",
            "website_zencore/static/src/snippets/services/001.scss",
            "website_zencore/static/src/snippets/implementation/001.scss",
            "website_zencore/static/src/snippets/approach/001.scss",
            "website_zencore/static/src/snippets/title/001.scss",
            "website_zencore/static/src/snippets/carousel/001.scss",
           # "website_zencore/static/src/snippets/integrations/001.scss",
       




            # Theme JS
            "website_zencore/static/src/js/header.js",
            "website_zencore/static/src/js/theme.js",
            "website_zencore/static/src/js/s_hypersonic_hero_v2.js",
            "website_zencore/static/src/js/s_hypersonic_stats.js",
            "website_zencore/static/src/js/s_hypersonic_services.js",
            "website_zencore/static/src/js/s_hypersonic_dynamic_carousel.js",
            "website_zencore/static/src/js/zencore_footer.js",
            


        ],
    },

    "installable": True,
    "application": False,
}
