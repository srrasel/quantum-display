<?php
if ( ! function_exists('quantum_display_post_type') ) {

// Register Custom Post Type
function quantum_display_post_type() {

	$labels = array(
		'name'                  => _x( 'Quantum Display', 'Post Type General Name', 'onemco' ),
		'singular_name'         => _x( 'Quantum Display', 'Post Type Singular Name', 'onemco' ),
		'menu_name'             => __( 'Quantum Display', 'onemco' ),
		'name_admin_bar'        => __( 'quantum display', 'onemco' ),
		'archives'              => __( 'Item Archives', 'onemco' ),
		'attributes'            => __( 'Item Attributes', 'onemco' ),
		'parent_item_colon'     => __( 'Parent Item:', 'onemco' ),
		'all_items'             => __( 'All Layouts', 'onemco' ),
		'add_new_item'          => __( 'Add New Layout', 'onemco' ),
		'add_new'               => __( 'Add New Layout', 'onemco' ),
		'new_item'              => __( 'New Layout', 'onemco' ),
		'edit_item'             => __( 'Edit Layout', 'onemco' ),
		'update_item'           => __( 'Update Layout', 'onemco' ),
		'view_item'             => __( 'View Layout', 'onemco' ),
		'view_items'            => __( 'View Layout', 'onemco' ),
		'search_items'          => __( 'Search Layout', 'onemco' ),
		'not_found'             => __( 'Not found', 'onemco' ),
		'not_found_in_trash'    => __( 'Not found in Trash', 'onemco' ),
		'featured_image'        => __( 'Featured Image', 'onemco' ),
		'set_featured_image'    => __( 'Set featured image', 'onemco' ),
		'remove_featured_image' => __( 'Remove featured image', 'onemco' ),
		'use_featured_image'    => __( 'Use as featured image', 'onemco' ),
		'insert_into_item'      => __( 'Insert into item', 'onemco' ),
		'uploaded_to_this_item' => __( 'Uploaded to this item', 'onemco' ),
		'items_list'            => __( 'Items list', 'onemco' ),
		'items_list_navigation' => __( 'Items list navigation', 'onemco' ),
		'filter_items_list'     => __( 'Filter items list', 'onemco' ),
	);
	$args = array(
		'label'                 => __( 'quantum display', 'onemco' ),
		'description'           => __( 'quantum display Description', 'onemco' ),
		'labels'                => $labels,
		'supports'              => array( 'title', 'editor', 'thumbnail'),
		'taxonomies'            => array( 'Quantum-category' ),
		'hierarchical'          => false,
		'public'                => true,
		'show_ui'               => true,
		'show_in_menu'          => true,
		'menu_position'         => 5,
		'show_in_admin_bar'     => true,
		'show_in_nav_menus'     => true,
		'can_export'            => true,
		'has_archive'           => true,
		'exclude_from_search'   => false,
		'publicly_queryable'    => true,
		'capability_type'       => 'page',
	);
	register_post_type( 'quantum_display', $args );


}
add_action( 'init', 'quantum_display_post_type', 0 );

}


if ( ! function_exists( 'custom_taxonomy' ) ) {

// Register Custom Taxonomy
function custom_taxonomy() {

	$labels = array(
		'name'                       => _x( 'Quantum Categories', 'Taxonomy General Name', 'onemco' ),
		'singular_name'              => _x( 'Quantum Category', 'Taxonomy Singular Name', 'onemco' ),
		'menu_name'                  => __( 'Quantum Category', 'onemco' ),
		'all_items'                  => __( 'All Items', 'onemco' ),
		'parent_item'                => __( 'Parent Item', 'onemco' ),
		'parent_item_colon'          => __( 'Parent Item:', 'onemco' ),
		'new_item_name'              => __( 'New Item Name', 'onemco' ),
		'add_new_item'               => __( 'Add New Item', 'onemco' ),
		'edit_item'                  => __( 'Edit Item', 'onemco' ),
		'update_item'                => __( 'Update Item', 'onemco' ),
		'view_item'                  => __( 'View Item', 'onemco' ),
		'separate_items_with_commas' => __( 'Separate items with commas', 'onemco' ),
		'add_or_remove_items'        => __( 'Add or remove items', 'onemco' ),
		'choose_from_most_used'      => __( 'Choose from the most used', 'onemco' ),
		'popular_items'              => __( 'Popular Items', 'onemco' ),
		'search_items'               => __( 'Search Items', 'onemco' ),
		'not_found'                  => __( 'Not Found', 'onemco' ),
		'no_terms'                   => __( 'No items', 'onemco' ),
		'items_list'                 => __( 'Items list', 'onemco' ),
		'items_list_navigation'      => __( 'Items list navigation', 'onemco' ),
	);
	$args = array(
		'labels'                     => $labels,
		'hierarchical'               => true,
		'public'                     => true,
		'show_ui'                    => true,
		'show_admin_column'          => true,
		'show_in_nav_menus'          => true,
		'show_tagcloud'              => true,
		'default_term' => array(
        'name' => 'Uncategorized',
        'slug' => 'uncategorized',
        'description' => 'This is default term'
    )
	);
	
	register_taxonomy( 'quantum-category', array( 'quantum_display' ), $args );

}
add_action( 'init', 'custom_taxonomy', 0 );

}
// Create your custom meta box


	function global_notice_meta_box() {

    $screens = array( 'post',  'quantum_display' );

    foreach ( $screens as $screen ) {
        add_meta_box(
            'global-notice',
            __( 'Website Url', 'sitepoint' ),
            'global_notice_meta_box_callback',
            $screen
        );
    }
}

add_action( 'add_meta_boxes', 'global_notice_meta_box' );

function global_notice_meta_box_callback( $post ) {

    // Add a nonce field so we can check for it later.
    wp_nonce_field( 'global_notice_nonce', 'global_notice_nonce' );

    $value = get_post_meta( $post->ID, '_global_notice', true );?>

<input type="url" style="width:100%" id="global_notice" name="global_notice" value="<?php echo esc_attr( $value ); ?>">'

<?php
}
/**
 * When the post is saved, saves our custom data.
 *
 * @param int $post_id
 */
function save_global_notice_meta_box_data( $post_id ) {

    // Check if our nonce is set.
    if ( ! isset( $_POST['global_notice_nonce'] ) ) {
        return;
    }

    // Verify that the nonce is valid.
    if ( ! wp_verify_nonce( $_POST['global_notice_nonce'], 'global_notice_nonce' ) ) {
        return;
    }

    // If this is an autosave, our form has not been submitted, so we don't want to do anything.
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }

    // Check the user's permissions.
    if ( isset( $_POST['post_type'] ) && 'page' == $_POST['post_type'] ) {

        if ( ! current_user_can( 'edit_page', $post_id ) ) {
            return;
        }

    }
    else {

        if ( ! current_user_can( 'edit_post', $post_id ) ) {
            return;
        }
    }

    /* OK, it's safe for us to save the data now. */

    // Make sure that it is set.
    if ( ! isset( $_POST['global_notice'] ) ) {
        return;
    }

    // Sanitize user input.
    $my_data = sanitize_text_field( $_POST['global_notice'] );

    // Update the meta field in the database.
    update_post_meta( $post_id, '_global_notice', $my_data );
}

add_action( 'save_post', 'save_global_notice_meta_box_data' );
