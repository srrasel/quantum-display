<?php

add_action('init', 'register_script');
function register_script() {
	    if ( ! wp_script_is( 'jquery', 'enqueued' )) {
    wp_enqueue_script('jquery');
		}
    wp_enqueue_script( 'custom_jquery', plugins_url('../js/main.min.js', __FILE__), array(), false, true);
 wp_register_style( 'fontawesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css', false, '1.0.0', 'all');
    wp_register_style( 'new_style', plugins_url('../css/new-style.css', __FILE__), false, '1.0.0', 'all');
}

// use the registered jquery and style above
add_action('wp_enqueue_scripts', 'enqueue_style');

function enqueue_style(){

   
   wp_enqueue_style( 'fontawesome' );
   wp_enqueue_style( 'new_style' );
}


add_action( 'admin_menu', 'rudr_top_lvl_menu' );
 
function rudr_top_lvl_menu(){
 
	add_submenu_page(
	'edit.php?post_type=quantum_display',
		'Generate Shortcode ', // page <title>Title</title>
		'Generate Shortcode', // Menu title
		'manage_options', // user capabilities
		'quantum_shortcode', // Menu slug
		'rudr_slider_page_callback' // this function prints the page content
		
	);
}
 
function rudr_slider_page_callback(){
	?>
	<div class="wrap">
			<h1><?php echo get_admin_page_title() ?></h1>
			
			<form method="post" action="">
			<div style="margin-top:30px;">
			<div style="margin-bottom:20px">
			<label>Posts Per Page </label>
			<input type="number" name="pnumber" placeholder="number" />
			</div>
			<div style="margin-bottom:20px">
			<label>Category Name </label>
			<select name="category" >
			          <option value="" >Choose option</option>
					   <?php   // set up taxonomies
                    $tax_one = 'quantum-category';
                    $post_type = 'quantum_display';

                    $categories = get_categories( array(
                        'type'                     => $post_type,
                        'orderby'                  => 'name',
                        'order'                    => 'ASC',
                        'hide_empty'               => 0,
                        'hierarchical'             => 1,
                        'taxonomy'                 => $tax_one ));
						           foreach ( $categories as $category ) : 
								   ?>
								   
					       <option value="<?php echo $category->name; ?>"><?php echo $category->name; ?></option>
						   <?php     endforeach;
						
						?>
			</select>
			
			</div>
			<div style="margin-bottom:20px">
			 <label>Column</label>
			 	<select name="columns" >
			          <option value="" >Choose option</option>
					  <option value=
					  1 >1</option>
					  <option value=2 >2</option>
					  <option value=3 >3</option>
					   <option value=4 >4</option>
			     </select>
			</div>
			<input type="submit" name="submit"value="Generate Shortcode"/><br/>
			
	     	<h3> Or you can show by Quantum Display by ids and column like this [quantum_display_by_id ids="1,2,3" col=3]</h3>	
			</div>
			</form>
<?php 


if (isset($_POST['submit'])) {
	?>
	
	
			<p> <?php if(($_POST['pnumber']>0) &&($_POST['category']!=null)&&($_POST['columns']>0)){?> [quantum_display posts=<?php echo $_POST['pnumber']; ?> cat="<?php echo $_POST['category']; ?>" col="<?php echo $_POST['columns']; ?>"]
			   
				
			<?php }
			   else if(($_POST['pnumber']>0) &&($_POST['category']!=null)){?> [quantum_display posts=<?php echo $_POST['pnumber']; ?> cat="<?php echo $_POST['category']; ?>"]
		
		<?Php }
			   
			  else if(($_POST['category']!=null)&&($_POST['columns']>0)) {?> [quantum_display cat="<?php echo $_POST['category']; ?>" col="<?php echo $_POST['columns']; ?>"]		
<?Php }
			   
			  else if(($_POST['pnumber']>0)&&($_POST['columns']>0)) {?> [quantum_displayall posts=<?php echo $_POST['pnumber']; ?> col="<?php echo $_POST['columns']; ?>"]
			<?php }
	
			  
			   
			  else if($_POST['pnumber']>0) {?> [quantum_displayall posts=<?php echo $_POST['pnumber']; ?>]
			<?php }
			  else if ($_POST['category']!=null){?> [quantum_display cat="<?php echo $_POST['category']; ?>"]
			  			<?php }
			  else if ($_POST['columns']>0){?> [quantum_displayall col=<?php echo $_POST['columns']; ?>]
			  <?php }
			  else{?>
				  [quantum_displayall]
			<?php   }?>
			</p>
<?php }?>
		</div>
	<?php
}

.swiper-pagination-bullet::before {
	width: 25px;
	height: 25px;
	/*! background: #fff; */
	border-radius: 100%;
  }
  .swiper-pagination-bullet.swiper-pagination-bullet-active::after {
	width: 25px;
	height: 25px;
	background: #fff !important;
	border-radius: 100%;
  }