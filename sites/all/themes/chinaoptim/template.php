<?php

/**
 *
 */
function chinaoptim_preprocess_page(&$variables)
{

  $variables['moscow_phone'] = theme_get_setting('moscow_phone', 'chinaoptim');
  $variables['china_phone'] = theme_get_setting('china_phone', 'chinaoptim');

  $main_menu = variable_get('menu_main_links_source', 'main-menu');
  $main_menu_expanded = menu_tree_page_data($main_menu);
  $variables['main_menu_expanded'] = menu_tree_output($main_menu_expanded);

  // dsm($variables);

  if (!empty($variables['node']) &&  in_array($variables['node']->type, array('analytics', 'news', 'press_release'))) {
    $node = $variables['node'];
    $breads = array();
    $breads[] = l(t('Home'), '<front>');
    switch ($node->type) {
      case 'news':
      case 'press_release':
        $breads[] = l('Пресс центр', 'press-center/news');
        break;

      case 'analytics':
        $breads[] = l('Аналитика', 'analytics');
        break;
    }
    $breads[] = $node->title;
    drupal_set_breadcrumb($breads);
  }
  // 
  $ya_ver = array(
    '#type' => 'html_tag',
    '#tag' => 'meta',
    '#attributes' => array(
      'content' =>  '4601c9a99418fdad',
      'name' => 'yandex-verification',
    )
  );
  drupal_add_html_head($ya_ver, 'yandex_verification');
  $gl_ver = array(
    '#type' => 'html_tag',
    '#tag' => 'meta',
    '#attributes' => array(
      'content' =>  'oFX5I8B2DqEB90VEsJxjOHrVDe4FJsY5ldK9h4Iu4rg',
      'name' => 'google-site-verification',
    )
  );
  drupal_add_html_head($gl_ver, 'google_site_verification');
}

/**
 *
 */
function chinaoptim_menu_tree__sub_main_menu($variables)
{

  return '<ul class="sub-menu">' . $variables['tree'] . '</ul>';
}

/**
 *
 */
function chinaoptim_menu_link__main_menu(array $variables)
{

  $element = $variables['element'];
  $sub_menu = '';

  $name_id = strtolower(strip_tags($element['#title']));
  $pattern = '/[^a-z]+/ ';
  $name_id = preg_replace($pattern, '', $name_id);
  $element['#attributes']['class'][] = 'menu-' . $element['#original_link']['mlid'] . ' ' . $name_id;
  $output = l($element['#title'], $element['#href'], $element['#localized_options']);
  if ($element['#below']) {
    $element['#below']['#theme_wrappers'] = array('menu_tree__sub_main_menu');
    $sub_menu = drupal_render($element['#below']);
  }

  return '<li' . drupal_attributes($element['#attributes']) . '>' . $output . $sub_menu . "</li>\n";


  $element = $variables['element'];
  $sub_menu = '';
  $name_id = strtolower(strip_tags($element['#title']));
  // remove colons and anything past colons
  if (strpos($name_id, ':')) $name_id = substr($name_id, 0, strpos($name_id, ':'));
  //Preserve alphanumerics, everything else goes away
  $pattern = '/[^a-z]+/ ';
  $name_id = preg_replace($pattern, '', $name_id);
  $element['#attributes']['class'][] = 'menu-' . $element['#original_link']['mlid'] . ' ' . $name_id;
  if ($element['#below']) {
    $sub_menu = drupal_render($element['#below']);
  }
  $output = l($element['#title'], $element['#href'], $element['#localized_options']);
  return '<li' . drupal_attributes($element['#attributes']) . '>' . $output . $sub_menu . "</li>\n";
}

/**
 * Node preprocess function 
 */
function chinaoptim_preprocess_node(&$vars)
{

  $node = $vars['node'];

  if ($node->type == 'news' || $node->type == 'press_release') {
    $vars['post_date'] = format_date($node->created, 'custom', 'd.m.Y');
  }
}

/**
 *
 */
function chinaoptim_breadcrumb($variables)
{
  $breadcrumb = $variables['breadcrumb'];

  // Удаляем крошки подтверждения форм для всех страниц с /node/*/done
  if (!empty($breadcrumb)) {
    // Проверяем, является ли текущая страница страницей подтверждения
    if (arg(0) == 'node' && is_numeric(arg(1)) && arg(2) == 'done') {
      // Удаляем крошки, которые содержат путь подтверждения форм
      $breadcrumb = array_filter($breadcrumb, function ($crumb) {
        // Удаляем крошки, содержащие /node/*/done
        return !preg_match('/\/node\/\d+\/done/', $crumb);
      });

      // Переиндексируем массив
      $breadcrumb = array_values($breadcrumb);
    }
  }


  if (!empty($breadcrumb)) {
    // Provide a navigational heading to give context for breadcrumb links to
    // screen-reader users. Make the heading invisible with .element-invisible.
    $output = '<h2 class="element-invisible">' . t('You are here') . '</h2>';

    $output .= '<div class="breadcrumb">' . implode(' / ', $breadcrumb) . '</div>';
    return $output;
  }
}

/**
 * Implements hook_form_alter().
 */
function chinaoptim_form_alter(&$form, &$form_state, $form_id)
{

  if ($form_id == 'search_block_form') {
    $form['search_block_form']['#attributes']['placeholder'] = 'Поиск';
  }
}

function chinaoptim_preprocess_html(&$variables)
{
  $viewport = array(
    '#type' => 'html_tag',
    '#tag' => 'meta',
    '#attributes' => array(
      'name' => 'viewport',
      'content' => 'width=device-width, initial-scale=1.0',
    ),
  );
  drupal_add_html_head($viewport, 'viewport');
}
