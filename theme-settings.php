<?php

/**
 * @file
 * Provides an additional config form for theme settings.
 */

use Drupal\Core\Form\FormStateInterface;

// Set theme name to use in the key values.
//$theme_name = \Drupal::theme()->getActiveTheme()->getName();

/**
 * Implements hook_form_system_theme_settings_alter().
 *
 * Form override for theme settings.
 */
function ccc_bs_form_system_theme_settings_alter(array &$form, FormStateInterface $form_state) {


  $form['refresh'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the refreshed design'),
      '#description' => t('Turn off to return to the previous design. Preview it with ?theme_preview=1 on any page.'),
      '#default_value' => theme_get_setting('refresh'),
      '#weight' => -100,
  ];
  $form['refresh_home'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the front page cards, compact phone header and single call to action'),
      '#description' => t('Needs the refreshed design. Turn off to return to the previous layout. Preview it with ?theme_preview=1 on any page.'),
      '#default_value' => theme_get_setting('refresh_home'),
      '#weight' => -99,
  ];
  $form['refresh_speed'] = [
      '#type' => 'checkbox',
      '#title' => t('Load reCAPTCHA and the skyline photo only when needed'),
      '#description' => t('Needs the refreshed design. Preview it with ?theme_preview=1 on any page.'),
      '#default_value' => theme_get_setting('refresh_speed'),
      '#weight' => -98,
  ];
  $form['refresh_article'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the new article layout'),
      '#description' => t('Needs the refreshed design. Preview it with ?theme_preview=1 on any article.'),
      '#default_value' => theme_get_setting('refresh_article'),
      '#weight' => -97,
  ];
  $form['refresh_mockup'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the 2026 client websites image on the front page'),
      '#description' => t('Needs the refreshed design and front page. Preview it with ?theme_preview=1 on the front page.'),
      '#default_value' => theme_get_setting('refresh_mockup'),
      '#weight' => -96,
  ];
  $form['refresh_thanks'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the new contact confirmation page'),
      '#description' => t('Needs the refreshed design. Preview it with /contact/confirmation?theme_preview=1. When off, the message in the webform settings is shown.'),
      '#default_value' => theme_get_setting('refresh_thanks'),
      '#weight' => -95,
  ];
  $form['refresh_leads'] = [
      '#type' => 'checkbox',
      '#title' => t('Use lead tracking, the front page testimonial, fewer feature tiles and footer links'),
      '#description' => t('Needs the refreshed design and front page. Preview it with ?theme_preview=1 on any page.'),
      '#default_value' => theme_get_setting('refresh_leads'),
      '#weight' => -94,
  ];
  $form['refresh_upgrade'] = [
      '#type' => 'checkbox',
      '#title' => t('Promote the free Drupal upgrade check'),
      '#description' => t('Links to /drupal-upgrade-check from older articles and the migration page. Needs the refreshed design. Preview it with ?theme_preview=1 on any page.'),
      '#default_value' => theme_get_setting('refresh_upgrade'),
      '#weight' => -93,
  ];
  $form['refresh_about'] = [
      '#type' => 'checkbox',
      '#title' => t('Show testimonials on service pages and link to the About page'),
      '#description' => t('Needs the refreshed design, and /about to be published. Preview it with ?theme_preview=1 on any page.'),
      '#default_value' => theme_get_setting('refresh_about'),
      '#weight' => -92,
  ];
  $form['refresh_modules'] = [
      '#type' => 'checkbox',
      '#title' => t('Show the Drupal modules we created'),
      '#description' => t('On the front page, Drupal development page and About page. Needs the refreshed design. Preview it with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_modules'),
      '#weight' => -91,
  ];
  $form['refresh_related'] = [
      '#type' => 'checkbox',
      '#title' => t('Show related articles and a matching service after each article'),
      '#description' => t('Needs the refreshed design and the new article layout. Preview it with ?theme_preview=1 on any article.'),
      '#default_value' => theme_get_setting('refresh_related'),
      '#weight' => -90,
  ];
  $form['refresh_menu'] = [
      '#type' => 'checkbox',
      '#title' => t('Open phone submenus with a tap anywhere on the menu item'),
      '#description' => t('Needs the refreshed design. Preview it on a phone with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_menu'),
      '#weight' => -89,
  ];
  $form['refresh_lightbox'] = [
      '#type' => 'checkbox',
      '#title' => t('Open article images larger when clicked'),
      '#description' => t('Needs the refreshed design and the new article layout. Preview it with ?theme_preview=1 on any article.'),
      '#default_value' => theme_get_setting('refresh_lightbox'),
      '#weight' => -88,
  ];
  $form['refresh_toc'] = [
      '#type' => 'checkbox',
      '#title' => t('Show an "On this page" box beside long articles'),
      '#description' => t('For articles whose section headings have ids. Needs the refreshed design and the new article layout. Preview it with ?theme_preview=1 on the article.'),
      '#default_value' => theme_get_setting('refresh_toc'),
      '#weight' => -87,
  ];
  $form['refresh_list'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the new layout for the articles page'),
      '#description' => t('Needs the refreshed design. Preview it with /articles?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_list'),
      '#weight' => -86,
  ];
  $form['refresh_nav'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the new full-screen phone menu'),
      '#description' => t('Needs the refreshed design. Preview it on a phone with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_nav'),
      '#weight' => -84,
  ];
  $form['refresh_drupal'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the new layout for the Drupal page'),
      '#description' => t('Local projects, facts and one closing call to action on /drupal-website-specialist. The page text is made for this layout, so change both together.'),
      '#default_value' => theme_get_setting('refresh_drupal'),
      '#weight' => -85,
  ];
  $form['refresh_access'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the accessibility improvements'),
      '#description' => t('Clearer text and links, a Pause button and keyboard controls for the front page quotes, and page landmarks for screen readers. Needs the refreshed design. Preview it with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_access'),
      '#weight' => -83,
  ];
  $form['refresh_closing'] = [
      '#type' => 'checkbox',
      '#title' => t('Show one closing message on service pages'),
      '#description' => t("Moves the page's closing message beside the contact form, instead of showing two boxes in a row. Needs the refreshed design. Preview it with ?theme_preview=1."),
      '#default_value' => theme_get_setting('refresh_closing'),
      '#weight' => -82,
  ];
  $form['refresh_filters'] = [
      '#type' => 'checkbox',
      '#title' => t('Show filters on the portfolio'),
      '#description' => t('Buttons to show only resorts, online stores and so on. Needs the refreshed design. Preview it with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_filters'),
      '#weight' => -81,
  ];
  $form['refresh_motion'] = [
      '#type' => 'checkbox',
      '#title' => t('Animate the client websites image on the front page'),
      '#description' => t('The websites in the picture scroll by themselves. Needs the 2026 client websites image. Preview it with ?theme_preview=1 on the front page.'),
      '#default_value' => theme_get_setting('refresh_motion'),
      '#weight' => -96,
  ];
  $form['refresh_project'] = [
      '#type' => 'checkbox',
      '#title' => t('Use the new project page layout'),
      '#description' => t('Portfolio projects: a picture and the facts at the top, cards for the lists, and a link to the next project. Needs the refreshed design. Preview it with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_project'),
      '#weight' => -80,
  ];
  $form['refresh_portal'] = [
      '#type' => 'checkbox',
      '#title' => t('Link to the customer portal'),
      '#description' => t('Customer Login at the top of every page and in the phone menu, bill pay links, and prices and order buttons on the hosting page. Needs the refreshed design. Preview it with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_portal'),
      '#weight' => -79,
  ];
  $form['refresh_analytics'] = [
      '#type' => 'checkbox',
      '#title' => t('Load Google Analytics after the page'),
      '#description' => t('Loads the Google Analytics file when a visitor starts using the page, or three seconds after it is ready. Very short visits may not be counted. Needs the refreshed design. Preview it with ?theme_preview=1.'),
      '#default_value' => theme_get_setting('refresh_analytics'),
      '#weight' => -78,
  ];
  $form['options_settings']['social_options_settings'] = [
      '#group' => 'bootstrap',
      '#type' => 'details',
      '#title' => t('Social Media Settings'),
  ];
  $form['options_settings']['social_options_settings']['facebook'] = [
      '#type' => 'textfield',
      '#title' => t('Facebook URL'),
      '#default_value' => theme_get_setting('facebook'),
  ];
  $form['options_settings']['social_options_settings']['twitter'] = [
      '#type' => 'textfield',
      '#title' => t('Twitter URL'),
      '#default_value' => theme_get_setting('twitter'),
  ];
  $form['options_settings']['social_options_settings']['youtube'] = [
      '#type' => 'textfield',
      '#title' => t('YouTube URL'),
      '#default_value' => theme_get_setting('youtube'),
  ];
  $form['options_settings']['social_options_settings']['googleplus'] = [
      '#type' => 'textfield',
      '#title' => t('Google+ URL'),
      '#default_value' => theme_get_setting('googleplus'),
  ];
  $form['options_settings']['social_options_settings']['linkedin'] = [
      '#type' => 'textfield',
      '#title' => t('LinkedIn URL'),
      '#default_value' => theme_get_setting('linkedin'),
  ];
  $form['options_settings']['social_options_settings']['pinterest'] = [
      '#type' => 'textfield',
      '#title' => t('Pinterest URL'),
      '#default_value' => theme_get_setting('pinterest'),
  ];
  $form['options_settings']['social_options_settings']['instagram'] = [
      '#type' => 'textfield',
      '#title' => t('Instagram URL'),
      '#default_value' => theme_get_setting('instagram'),
  ];
}
