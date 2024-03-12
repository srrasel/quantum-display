<?php


function quantum_display_showcase($atts){
	extract(shortcode_atts(array(
      'posts'=>'4',
      'cat'=>'',
      'col'=>3,
   ), $atts));
    global $post;
$args = array(
 'post_type' => 'quantum_display',
 'posts_per_page' => $posts,
 'post__not_in' => array( $post->ID),
  'tax_query' => array(
                array(
                'taxonomy' => 'quantum-category',
                'field' => 'slug',
                'terms' => $cat
                )  
            )
 
);
// the query
$query = new WP_Query( $args );
ob_start();
?>

<div class="container-condensed mb-3">
           <div class="row gx-lg-5">
           <?php if ( $query->have_posts() ) { ?>
            <?php while ( $query->have_posts() ) : $query->the_post() ; ?>
                        <div class="<?php if($col==2) {echo 'col-md-6 ';} else if($col==3){echo 'col-md-4';} else if($col==1){ echo 'col-md-12';} else if($col==4){ echo 'col-md-3';}else{echo 'col-md-6 ';}?> col-xs-12  mb-4 mb-lg-5">
                            <div class="card rounded-6 overflow-hidden hover-shadow">
                                <div class="card-thumbnail hover-border">
                               
                                  <?php  the_post_thumbnail(); ?>
                                     
                                </div>
                                <div class="p-bottom">
                                    <h3> <?php the_title(); ?></h3>
                                    <div class="item-meta d-lg-flex">
                                        <span class="me-2 p3">
                                            
                                           <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24"><path d="M320-240q-100.077 0-170.039-69.961Q80-379.923 80-480q0-100.077 69.961-170.039Q219.923-720 320-720q36.231 0 69.423 10.384 33.192 10.385 61.038 30.154-41.077 39-63.461 90.846Q364.615-536.769 364.615-480T387-371.384q22.384 51.846 63.461 90.846-27.846 19.769-61.038 30.154Q356.231-240 320-240Zm320 0q-36.231 0-69.423-10.384-33.192-10.385-61.038-30.154 7.769-7.077 14.692-15.116 6.923-8.038 13.769-16.038 21.77 15.077 47.539 23.384Q611.308-280 640-280q83 0 141.5-58.5T840-480q0-83-58.5-141.5T640-680q-28.692 0-54.461 8.308-25.769 8.307-47.539 23.384-6.846-8-13.769-16.038-6.923-8.039-14.692-15.116 27.846-19.769 61.038-30.154Q603.769-720 640-720q100.077 0 170.039 69.961Q880-580.077 880-480q0 100.077-69.961 170.039Q740.077-240 640-240Zm-160-62.307q-37.769-33.616-58.885-80Q400-428.692 400-480t21.115-97.693q21.116-46.384 58.885-80 37.769 33.616 58.885 80Q560-531.308 560-480t-21.115 97.693q-21.116 46.384-58.885 80Z"/></svg>

                                        </span>
                                    <?php  $terms = get_the_terms( $post->ID, 'quantum-category' );
                                     
                                    foreach($terms as $term) { ?>
                                        <span class="p3">
                                            <?php echo $term->name; ?>
                                            <span style="margin-left:5px"></span>
                                        </span>
                                        
                                    <?php
                                    }?>
                                   
                                        
                                    </div>
                                </div>
                                <a class="stretched-link" href="<?php echo get_post_meta( $post->ID, '_global_notice', true ); ?>" action-live-preview="" data-preview-title="Marketplace"><span class="sr-only">View Demo</span></a>
                            </div>
                        </div>
                       
                        <?php endwhile; 
}
           
wp_reset_postdata();
?>
                    </div>
                </div>
     <?php return ob_get_clean();
}
add_shortcode('quantum_display', 'quantum_display_showcase');



function quantum_display_showcaseall($atts){
	extract(shortcode_atts(array(
      'posts'=>'-1',
      'col'=>'2',
   ), $atts));
    global $post;
$args = array(
 'post_type' => 'quantum_display',
 'posts_per_page' => $posts,
 'post__not_in' => array( $post->ID),
 
);
// the query
$query = new WP_Query( $args );
ob_start();
?>

<div class=" container-condensed mb-3">
           <div class="row gx-lg-5">
           <?php if ( $query->have_posts() ) { ?>
            <?php while ( $query->have_posts() ) : $query->the_post() ; ?>
                      <div class="<?php if($col==2) {echo 'col-md-6 ';} else if($col==3){echo 'col-md-4';} else if($col==1){ echo 'col-md-12';} else if($col==4){ echo 'col-md-3';}else{echo 'col-md-6 ';}?> col-xs-12  mb-4 mb-lg-5">
                            <div class="card rounded-6 overflow-hidden hover-shadow">
                                <div class="card-thumbnail hover-border">
                               
                                  <?php  the_post_thumbnail(); ?>
                                     
                                </div>
                                <div class="p-bottom">
                                    <h3> <?php the_title(); ?></h3>
                                    <div class="item-meta d-lg-flex">
                                        <span class="me-2 p3">
                                            
                                           <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24"><path d="M320-240q-100.077 0-170.039-69.961Q80-379.923 80-480q0-100.077 69.961-170.039Q219.923-720 320-720q36.231 0 69.423 10.384 33.192 10.385 61.038 30.154-41.077 39-63.461 90.846Q364.615-536.769 364.615-480T387-371.384q22.384 51.846 63.461 90.846-27.846 19.769-61.038 30.154Q356.231-240 320-240Zm320 0q-36.231 0-69.423-10.384-33.192-10.385-61.038-30.154 7.769-7.077 14.692-15.116 6.923-8.038 13.769-16.038 21.77 15.077 47.539 23.384Q611.308-280 640-280q83 0 141.5-58.5T840-480q0-83-58.5-141.5T640-680q-28.692 0-54.461 8.308-25.769 8.307-47.539 23.384-6.846-8-13.769-16.038-6.923-8.039-14.692-15.116 27.846-19.769 61.038-30.154Q603.769-720 640-720q100.077 0 170.039 69.961Q880-580.077 880-480q0 100.077-69.961 170.039Q740.077-240 640-240Zm-160-62.307q-37.769-33.616-58.885-80Q400-428.692 400-480t21.115-97.693q21.116-46.384 58.885-80 37.769 33.616 58.885 80Q560-531.308 560-480t-21.115 97.693q-21.116 46.384-58.885 80Z"/></svg>

                                        </span>
                                    <?php  $terms = get_the_terms( $post->ID, 'quantum-category' );
                                     
                                    foreach($terms as $term) { ?>
                                        <span class="p3">
                                            <?php echo $term->name; ?>
                                            <span style="margin-left:5px"></span>
                                        </span>
                                        
                                    <?php
                                    }?>
                                   
                                        
                                    </div>
                                </div>
                                <a class="stretched-link" href="<?php echo get_post_meta( $post->ID, '_global_notice', true ); ?>" action-live-preview="" data-preview-title="Marketplace"><span class="sr-only">View Demo</span></a>
                            </div>
                        </div>
                       
                        <?php endwhile; 
}
           
wp_reset_postdata();
?>
                    </div>
                </div>
     <?php return ob_get_clean();
}
add_shortcode('quantum_displayall', 'quantum_display_showcaseall');

function quantum_display_showcaseallid($atts){
    extract(shortcode_atts(array(
        'posts' => '-1',
        'col'   => '2',
        'ids'   => '', // New attribute for post IDs
    ), $atts));

    $post_ids = explode(',', $ids); // Split comma-separated IDs into an array

    $args = array(
        'post_type'      => 'quantum_display',
        'posts_per_page' => $posts,
        'post__in'       => $post_ids, // Use the provided post IDs
        'post__not_in'   => array($post->ID),
        'meta_query' => array(
            array(
                'key' => '_global_notice', // Change to your custom meta field name
                'compare' => 'EXISTS', // Check if the meta field exists
            ),
        )
    );

    $query = new WP_Query($args);
    ob_start();
    ?>

    <div class="container-condensed mb-3">
        <div class="row gx-lg-5">
            <?php if ($query->have_posts()) { ?>
                <?php while ($query->have_posts()) : $query->the_post(); ?>
                    <div class="<?php if($col==2) {echo 'col-md-6 ';} else if($col==3){echo 'col-md-4';} else if($col==1){ echo 'col-md-12';} else if($col==4){ echo 'col-md-3';}else{echo 'col-md-6 ';}?> col-xs-12  mb-4 mb-lg-5">
                            <div class="card rounded-6 overflow-hidden hover-shadow">
                                <div class="card-thumbnail hover-border">
                               
                                  <?php  the_post_thumbnail(); ?>
                                     
                                </div>
                                <div class="p-bottom">
                                    <h3> <?php the_title(); ?></h3>
                                    <div class="item-meta d-lg-flex">
                                        <span class="me-2 p3">
                                            
                                           <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24"><path d="M320-240q-100.077 0-170.039-69.961Q80-379.923 80-480q0-100.077 69.961-170.039Q219.923-720 320-720q36.231 0 69.423 10.384 33.192 10.385 61.038 30.154-41.077 39-63.461 90.846Q364.615-536.769 364.615-480T387-371.384q22.384 51.846 63.461 90.846-27.846 19.769-61.038 30.154Q356.231-240 320-240Zm320 0q-36.231 0-69.423-10.384-33.192-10.385-61.038-30.154 7.769-7.077 14.692-15.116 6.923-8.038 13.769-16.038 21.77 15.077 47.539 23.384Q611.308-280 640-280q83 0 141.5-58.5T840-480q0-83-58.5-141.5T640-680q-28.692 0-54.461 8.308-25.769 8.307-47.539 23.384-6.846-8-13.769-16.038-6.923-8.039-14.692-15.116 27.846-19.769 61.038-30.154Q603.769-720 640-720q100.077 0 170.039 69.961Q880-580.077 880-480q0 100.077-69.961 170.039Q740.077-240 640-240Zm-160-62.307q-37.769-33.616-58.885-80Q400-428.692 400-480t21.115-97.693q21.116-46.384 58.885-80 37.769 33.616 58.885 80Q560-531.308 560-480t-21.115 97.693q-21.116 46.384-58.885 80Z"/></svg>

                                        </span>
                                    <?php  $terms = get_the_terms( $post->ID, 'quantum-category' );
                                     
                                    foreach($terms as $term) { ?>
                                        <span class="p3">
                                            <?php echo $term->name; ?>
                                            <span style="margin-left:5px"></span>
                                        </span>
                                        
                                    <?php
                                    }?>
                                   
                                        
                                    </div>
                                </div>
                                <a class="stretched-link" href="<?php $global_notice = get_post_meta(get_the_ID(), '_global_notice', true); echo esc_url($global_notice);?>" action-live-preview="" data-preview-title="Marketplace"><span class="sr-only">View Demo</span></a>
                            </div>
                        </div>
                <?php endwhile;
                wp_reset_postdata();
            } else { ?>
                <p>No posts found</p>
            <?php } ?>
        </div>
    </div>

    <?php return ob_get_clean();
}
add_shortcode('quantum_display_by_id', 'quantum_display_showcaseallid');
