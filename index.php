<?php

/**
 * The plugin is created by onemco
 *
 * This file is read by WordPress to generate the plugin information in the plugin
 * admin area. This file also includes all of the dependencies used by the plugin,
 * registers the activation and deactivation functions, and defines a function
 * that starts the plugin.
 *
 * @link              https://onemco.com
 * @since             3.0.9
 * @package           Quantum_Display
 *
 * @wordpress-plugin
 * Plugin Name:       Quantum Display
 * Plugin URI:        https://onemco.com
 * Description:       Quantum Display plugin is designed by ONEMCO Team to make displaying websites easier than ever before. It allows you to quickly and easily customise the look of your site, so that it stands out from the rest. With Quantum Display, you can create stunning layouts and add eye-catching animations that will capture the attention of your visitors.
 * Version:           3.0.9
 * Author:            Onemco
 * Author URI:        https://onemco.com
 * License:           GPL-2.0+
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain:       quantum-display
 * Domain Path:       /languages
 */

// If this file is called directly, abort.
// register jquery and style on initialization
require_once('includes/index.php');
require_once('includes/post-type.php');
require_once('includes/shortcode.php');


