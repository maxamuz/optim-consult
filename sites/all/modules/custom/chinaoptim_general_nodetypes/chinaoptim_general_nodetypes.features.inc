<?php
/**
 * @file
 * chinaoptim_general_nodetypes.features.inc
 */

/**
 * Implements hook_node_info().
 */
function chinaoptim_general_nodetypes_node_info() {
  $items = array(
    'analytics' => array(
      'name' => t('Аналитика'),
      'base' => 'node_content',
      'description' => '',
      'has_title' => '1',
      'title_label' => t('Заголовок'),
      'help' => '',
    ),
    'news' => array(
      'name' => t('Новость'),
      'base' => 'node_content',
      'description' => t('Новостной материал'),
      'has_title' => '1',
      'title_label' => t('Название'),
      'help' => '',
    ),
    'page' => array(
      'name' => t('Страница'),
      'base' => 'node_content',
      'description' => t('Материал со статичным текстом, который редко меняется'),
      'has_title' => '1',
      'title_label' => t('Заголовок'),
      'help' => '',
    ),
    'press_release' => array(
      'name' => t('Пресс-релиз'),
      'base' => 'node_content',
      'description' => t('Новостные пресс-релизы'),
      'has_title' => '1',
      'title_label' => t('Заголовок'),
      'help' => '',
    ),
  );
  drupal_alter('node_info', $items);
  return $items;
}
