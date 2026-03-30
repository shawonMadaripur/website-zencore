# -*- coding: utf-8 -*-

from odoo import models, fields

class ResConfigSettings(models.TransientModel):
    _inherit = 'res.config.settings'

    zencore_whatsapp_enable = fields.Boolean(
        string='Enable WhatsApp Widget',
        config_parameter='website_zencore.whatsapp_enable',
        default=False
    )

    zencore_whatsapp_number = fields.Char(
        string='WhatsApp Number',
        config_parameter='website_zencore.whatsapp_number',
        help='Enter WhatsApp number with country code (e.g., 8801686606363)'
    )
    
    zencore_whatsapp_name = fields.Char(
        string='Display Name',
        config_parameter='website_zencore.whatsapp_name',
        default='Lauren Bennett',
        help='Name to display on the widget'
    )
    
    zencore_whatsapp_status = fields.Char(
        string='Status Message',
        config_parameter='website_zencore.whatsapp_status',
        default='Available Now',
        help='Status message to display'
    )
    
    zencore_whatsapp_button_text = fields.Char(
        string='Button Text',
        config_parameter='website_zencore.whatsapp_button_text',
        default='Contact',
        help='Text for the action button'
    )