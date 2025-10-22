<?php

/**
 * @file
 * Theme setting callbacks for the garland theme.
 */

/**
 * Implements hook_form_FORM_ID_alter().
 *
 * @param $form
 *   The form.
 * @param $form_state
 *   The form state.
 */
function chinaoptim_form_system_theme_settings_alter(&$form, &$form_state) {

  $form['moscow_phone'] = array(
    '#type' => 'textfield',
    '#title' => 'Контакты в Москве',
    '#default_value' => theme_get_setting('moscow_phone', 'chinaoptim'),    
  );  

  $form['china_phone'] = array(
     '#type' => 'textfield',
    '#title' => 'Контакты в Китае',
    '#default_value' => theme_get_setting('china_phone', 'chinaoptim'),    
  );
  
}
