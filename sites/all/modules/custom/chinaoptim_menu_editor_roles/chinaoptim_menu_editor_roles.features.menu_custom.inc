<?php
/**
 * @file
 * chinaoptim_menu_editor_roles.features.menu_custom.inc
 */

/**
 * Implements hook_menu_default_menu_custom().
 */
function chinaoptim_menu_editor_roles_menu_default_menu_custom() {
  $menus = array();

  // Exported menu: menu-china.
  $menus['menu-china'] = array(
    'menu_name' => 'menu-china',
    'title' => 'Маркетинг в цифрах',
    'description' => '',
  );
  // Exported menu: menu-exhibitions.
  $menus['menu-exhibitions'] = array(
    'menu_name' => 'menu-exhibitions',
    'title' => 'Выставки в Китае',
    'description' => '',
  );
  // Exported menu: menu-inspect.
  $menus['menu-inspect'] = array(
    'menu_name' => 'menu-inspect',
    'title' => 'Инспекторские услуги по Китаю',
    'description' => '',
  );
  // Exported menu: menu-services.
  $menus['menu-services'] = array(
    'menu_name' => 'menu-services',
    'title' => 'Услуги по Китаю',
    'description' => '',
  );
  // Exported menu: menu-special.
  $menus['menu-special'] = array(
    'menu_name' => 'menu-special',
    'title' => 'Специальные услуги в Китае',
    'description' => '',
  );
  // Translatables
  // Included for use with string extractors like potx.
  t('Выставки в Китае');
  t('Инспекторские услуги по Китаю');
  t('Маркетинг в цифрах');
  t('Специальные услуги в Китае');
  t('Услуги по Китаю');

  return $menus;
}
