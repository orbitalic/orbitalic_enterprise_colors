{
    'name': 'Orbitalic Enterprise Colors',
    'version': '19.0.1.1.0',
    'category': 'Tools/UI',
    'summary': 'Override backend colors to match Odoo 19 Enterprise style',
    'description': """
        Applies Odoo 19 Enterprise color scheme to the Community backend:
        - Main navbar: white background, black text
        - Primary action buttons: #714B67
        - List view record selection: #017e84
        - Full screen home menu and mobile app sidebar
    """,
    'author': 'Orbitalic',
    'depends': ['web'],
    'assets': {

        # Prepend before Odoo's primary_variables.scss so !default variables are overridden
        'web._assets_primary_variables': [
            ('prepend', 'orbitalic_enterprise_colors/static/src/scss/primary_variables.scss'),
        ],
        # CSS rules for navbar (cannot be done via SCSS variables alone)
        'web.assets_backend': [
            'orbitalic_enterprise_colors/static/src/scss/theme_overrides.scss',
            'orbitalic_enterprise_colors/static/src/webclient/**/*',
        ],
        'web.assets_web': [
            ('replace', 'web/static/src/main.js', 'orbitalic_enterprise_colors/static/src/main.js'),
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
    'license': 'LGPL-3',
}
