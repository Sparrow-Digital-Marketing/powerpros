/* eslint-disable @next/next/no-img-element -- Source image crops and responsive sizes are intentional. */

import Link from "next/link";
import { business } from "./business";

export function Header({ contactHref = "#quote" }: { contactHref?: string } = {}) {
  return (
    <header className="et-l et-l--header">
      <div className="et_builder_inner_content et_pb_gutters3">
        <div className="et_pb_with_border et_pb_section et_pb_section_0_tb_header et_pb_with_background et_section_regular et_pb_section--with-menu">
          <div className="et_pb_row et_pb_row_0_tb_header et_pb_row--with-menu">
            <div className="et_pb_column et_pb_column_1_5 et_pb_column_0_tb_header et_pb_css_mix_blend_mode_passthrough">
              <div className="et_pb_module et_pb_image et_pb_image_0_tb_header">
                <Link href="/">
                  <span className="et_pb_image_wrap">
                    <img fetchPriority="high" decoding="async" width="415" height="126" src="/media/PowerPros_logo01.png" alt="Power Pros Electrical Services" title="PowerPros_logo01" srcSet="/media/PowerPros_logo01.png 415w, /media/PowerPros_logo01-300x91.png 300w" sizes="(max-width: 415px) 100vw, 415px" className="wp-image-12" />
                  </span>
                </Link>
              </div>
            </div>
            <div className="et_pb_column et_pb_column_3_5 et_pb_column_1_tb_header et_pb_css_mix_blend_mode_passthrough et_pb_column--with-menu">
              <div id="desk_header" className="et_pb_module et_pb_menu et_pb_menu_0_tb_header et_pb_bg_layout_light et_pb_text_align_center et_pb_text_align_right-tablet et_dropdown_animation_fade et_pb_menu--without-logo et_pb_menu--style-left_aligned">
                <div className="et_pb_menu_inner_container clearfix">
                  <div className="et_pb_menu__wrap">
                    <div className="et_pb_menu__menu">
                      <nav className="et-menu-nav" aria-label="Main navigation">
                        <ul id="menu-header-menu" className="et-menu nav">
                          <li className="et_pb_menu_page_id-39 menu-item menu-item-type-custom menu-item-object-custom menu-item-39">
                            <Link href="/about">{"About"}</Link>
                          </li>
                          <li className="et_pb_menu_page_id-153 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-315">
                            <Link href="/commercial-services">{"Commercial Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-244 menu-item menu-item-type-post_type menu-item-object-page menu-item-316">
                                <Link href="/commercial-services/new-build">{"New Build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-322 menu-item menu-item-type-post_type menu-item-object-page menu-item-345">
                                <Link href="/commercial-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-326 menu-item menu-item-type-post_type menu-item-object-page menu-item-344">
                                <Link href="/commercial-services/bucket-truck">{"Bucket Truck"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-329 menu-item menu-item-type-post_type menu-item-object-page menu-item-343">
                                <Link href="/commercial-services/surveillance-camera-installation">{"Surveillance Camera Installation"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-334 menu-item menu-item-type-post_type menu-item-object-page menu-item-342">
                                <Link href="/commercial-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-337 menu-item menu-item-type-post_type menu-item-object-page menu-item-341">
                                <Link href="/commercial-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-306 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-309">
                            <Link href="/residential-services">{"Residential Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-520 menu-item menu-item-type-post_type menu-item-object-page menu-item-546">
                                <Link href="/residential-services/new-build">{"New build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-526 menu-item menu-item-type-post_type menu-item-object-page menu-item-547">
                                <Link href="/residential-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-535 menu-item menu-item-type-post_type menu-item-object-page menu-item-544">
                                <Link href="/residential-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-539 menu-item menu-item-type-post_type menu-item-object-page menu-item-545">
                                <Link href="/residential-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-44 menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-44">
                            <Link href="/projects">{"Projects"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-402 menu-item menu-item-type-post_type menu-item-object-page menu-item-416">
                                <Link href="/projects/commercial">{"Commercial"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-430 menu-item menu-item-type-post_type menu-item-object-page menu-item-516">
                                <Link href="/projects/county-and-state">{"County & State"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-398 menu-item menu-item-type-post_type menu-item-object-page menu-item-418">
                                <Link href="/projects/health-fitness">{"Health & Fitness"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-404 menu-item menu-item-type-post_type menu-item-object-page menu-item-415">
                                <Link href="/projects/project-management">{"Project Management"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-406 menu-item menu-item-type-post_type menu-item-object-page menu-item-414">
                                <Link href="/projects/real-estate-development">{"Real Estate Development"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-408 menu-item menu-item-type-post_type menu-item-object-page menu-item-413">
                                <Link href="/projects/residential">{"Residential"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-354 menu-item menu-item-type-post_type menu-item-object-page menu-item-374">
                                <Link href="/projects/restaurant">{"Restaurant"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-410 menu-item menu-item-type-post_type menu-item-object-page menu-item-412">
                                <Link href="/projects/retail">{"Retail"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-45 menu-item menu-item-type-custom menu-item-object-custom menu-item-45">
                            <a href="#">{"FAQs"}</a>
                          </li>
                          <li className="et_pb_menu_page_id-46 menu-item menu-item-type-custom menu-item-object-custom menu-item-46">
                            <Link href={contactHref}>{"Contact"}</Link>
                          </li>
                        </ul>
                      </nav>
                    </div>
                    <div className="et_mobile_nav_menu">
                      <div className="mobile_nav closed">
                        <button type="button" className="mobile_menu_bar" aria-label="Toggle navigation" aria-controls="mobile-menu-1" aria-expanded="false"></button>
                        <ul className="et_mobile_menu" id="mobile-menu-1">
                          <li className="et_pb_menu_page_id-39 menu-item menu-item-type-custom menu-item-object-custom menu-item-39">
                            <Link href="/about">{"About"}</Link>
                          </li>
                          <li className="et_pb_menu_page_id-153 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-315">
                            <Link href="/commercial-services">{"Commercial Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-244 menu-item menu-item-type-post_type menu-item-object-page menu-item-316">
                                <Link href="/commercial-services/new-build">{"New Build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-322 menu-item menu-item-type-post_type menu-item-object-page menu-item-345">
                                <Link href="/commercial-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-326 menu-item menu-item-type-post_type menu-item-object-page menu-item-344">
                                <Link href="/commercial-services/bucket-truck">{"Bucket Truck"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-329 menu-item menu-item-type-post_type menu-item-object-page menu-item-343">
                                <Link href="/commercial-services/surveillance-camera-installation">{"Surveillance Camera Installation"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-334 menu-item menu-item-type-post_type menu-item-object-page menu-item-342">
                                <Link href="/commercial-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-337 menu-item menu-item-type-post_type menu-item-object-page menu-item-341">
                                <Link href="/commercial-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-306 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-309">
                            <Link href="/residential-services">{"Residential Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-520 menu-item menu-item-type-post_type menu-item-object-page menu-item-546">
                                <Link href="/residential-services/new-build">{"New build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-526 menu-item menu-item-type-post_type menu-item-object-page menu-item-547">
                                <Link href="/residential-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-535 menu-item menu-item-type-post_type menu-item-object-page menu-item-544">
                                <Link href="/residential-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-539 menu-item menu-item-type-post_type menu-item-object-page menu-item-545">
                                <Link href="/residential-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-44 menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-44">
                            <Link href="/projects">{"Projects"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-402 menu-item menu-item-type-post_type menu-item-object-page menu-item-416">
                                <Link href="/projects/commercial">{"Commercial"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-430 menu-item menu-item-type-post_type menu-item-object-page menu-item-516">
                                <Link href="/projects/county-and-state">{"County & State"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-398 menu-item menu-item-type-post_type menu-item-object-page menu-item-418">
                                <Link href="/projects/health-fitness">{"Health & Fitness"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-404 menu-item menu-item-type-post_type menu-item-object-page menu-item-415">
                                <Link href="/projects/project-management">{"Project Management"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-406 menu-item menu-item-type-post_type menu-item-object-page menu-item-414">
                                <Link href="/projects/real-estate-development">{"Real Estate Development"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-408 menu-item menu-item-type-post_type menu-item-object-page menu-item-413">
                                <Link href="/projects/residential">{"Residential"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-354 menu-item menu-item-type-post_type menu-item-object-page menu-item-374">
                                <Link href="/projects/restaurant">{"Restaurant"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-410 menu-item menu-item-type-post_type menu-item-object-page menu-item-412">
                                <Link href="/projects/retail">{"Retail"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-45 menu-item menu-item-type-custom menu-item-object-custom menu-item-45">
                            <a href="#">{"FAQs"}</a>
                          </li>
                          <li className="et_pb_menu_page_id-46 menu-item menu-item-type-custom menu-item-object-custom menu-item-46">
                            <Link href={contactHref}>{"Contact"}</Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="et_pb_column et_pb_column_1_5 et_pb_column_2_tb_header et_pb_css_mix_blend_mode_passthrough et-last-child">
              <div className="et_pb_module et_pb_image et_pb_image_1_tb_header">
                <a href="tel:4755598017">
                  <span className="et_pb_image_wrap">
                    <img decoding="async" width="250" height="40" src="/media/phone-number_uppver-navigation.png" alt="Call Power Pros at (475) 559-8017" title="phone number_uppver navigation" className="wp-image-32" />
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="et_pb_row et_pb_row_1_tb_header et_pb_row--with-menu">
            <div className="et_pb_column et_pb_column_4_4 et_pb_column_3_tb_header et_pb_css_mix_blend_mode_passthrough et-last-child et_pb_column--with-menu">
              <div className="et_pb_module et_pb_menu et_pb_menu_1_tb_header et_pb_bg_layout_light et_pb_text_align_right et_dropdown_animation_fade et_pb_menu--with-logo et_pb_menu--style-left_aligned">
                <div className="et_pb_menu_inner_container clearfix">
                  <div className="et_pb_menu__logo-wrap">
                    <div className="et_pb_menu__logo">
                      <Link href="/">
                        <img decoding="async" width="415" height="126" src="/media/PowerPros_logo01.png" alt="Power Pros Electrical Services" srcSet="/media/PowerPros_logo01.png 415w, /media/PowerPros_logo01-300x91.png 300w" sizes="(max-width: 415px) 100vw, 415px" className="wp-image-12" />
                      </Link>
                    </div>
                  </div>
                  <div className="et_pb_menu__wrap">
                    <div className="et_pb_menu__menu">
                      <nav className="et-menu-nav" aria-label="Main navigation">
                        <ul id="menu-header-menu-1" className="et-menu nav">
                          <li className="et_pb_menu_page_id-39 menu-item menu-item-type-custom menu-item-object-custom menu-item-39">
                            <Link href="/about">{"About"}</Link>
                          </li>
                          <li className="et_pb_menu_page_id-153 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-315">
                            <Link href="/commercial-services">{"Commercial Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-244 menu-item menu-item-type-post_type menu-item-object-page menu-item-316">
                                <Link href="/commercial-services/new-build">{"New Build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-322 menu-item menu-item-type-post_type menu-item-object-page menu-item-345">
                                <Link href="/commercial-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-326 menu-item menu-item-type-post_type menu-item-object-page menu-item-344">
                                <Link href="/commercial-services/bucket-truck">{"Bucket Truck"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-329 menu-item menu-item-type-post_type menu-item-object-page menu-item-343">
                                <Link href="/commercial-services/surveillance-camera-installation">{"Surveillance Camera Installation"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-334 menu-item menu-item-type-post_type menu-item-object-page menu-item-342">
                                <Link href="/commercial-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-337 menu-item menu-item-type-post_type menu-item-object-page menu-item-341">
                                <Link href="/commercial-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-306 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-309">
                            <Link href="/residential-services">{"Residential Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-520 menu-item menu-item-type-post_type menu-item-object-page menu-item-546">
                                <Link href="/residential-services/new-build">{"New build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-526 menu-item menu-item-type-post_type menu-item-object-page menu-item-547">
                                <Link href="/residential-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-535 menu-item menu-item-type-post_type menu-item-object-page menu-item-544">
                                <Link href="/residential-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-539 menu-item menu-item-type-post_type menu-item-object-page menu-item-545">
                                <Link href="/residential-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-44 menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-44">
                            <Link href="/projects">{"Projects"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-402 menu-item menu-item-type-post_type menu-item-object-page menu-item-416">
                                <Link href="/projects/commercial">{"Commercial"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-430 menu-item menu-item-type-post_type menu-item-object-page menu-item-516">
                                <Link href="/projects/county-and-state">{"County & State"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-398 menu-item menu-item-type-post_type menu-item-object-page menu-item-418">
                                <Link href="/projects/health-fitness">{"Health & Fitness"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-404 menu-item menu-item-type-post_type menu-item-object-page menu-item-415">
                                <Link href="/projects/project-management">{"Project Management"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-406 menu-item menu-item-type-post_type menu-item-object-page menu-item-414">
                                <Link href="/projects/real-estate-development">{"Real Estate Development"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-408 menu-item menu-item-type-post_type menu-item-object-page menu-item-413">
                                <Link href="/projects/residential">{"Residential"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-354 menu-item menu-item-type-post_type menu-item-object-page menu-item-374">
                                <Link href="/projects/restaurant">{"Restaurant"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-410 menu-item menu-item-type-post_type menu-item-object-page menu-item-412">
                                <Link href="/projects/retail">{"Retail"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-45 menu-item menu-item-type-custom menu-item-object-custom menu-item-45">
                            <a href="#">{"FAQs"}</a>
                          </li>
                          <li className="et_pb_menu_page_id-46 menu-item menu-item-type-custom menu-item-object-custom menu-item-46">
                            <Link href={contactHref}>{"Contact"}</Link>
                          </li>
                        </ul>
                      </nav>
                    </div>
                    <div className="et_mobile_nav_menu">
                      <div className="mobile_nav closed">
                        <button type="button" className="mobile_menu_bar" aria-label="Toggle navigation" aria-controls="mobile-menu-2" aria-expanded="false"></button>
                        <ul className="et_mobile_menu" id="mobile-menu-2">
                          <li className="et_pb_menu_page_id-39 menu-item menu-item-type-custom menu-item-object-custom menu-item-39">
                            <Link href="/about">{"About"}</Link>
                          </li>
                          <li className="et_pb_menu_page_id-153 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-315">
                            <Link href="/commercial-services">{"Commercial Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-244 menu-item menu-item-type-post_type menu-item-object-page menu-item-316">
                                <Link href="/commercial-services/new-build">{"New Build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-322 menu-item menu-item-type-post_type menu-item-object-page menu-item-345">
                                <Link href="/commercial-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-326 menu-item menu-item-type-post_type menu-item-object-page menu-item-344">
                                <Link href="/commercial-services/bucket-truck">{"Bucket Truck"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-329 menu-item menu-item-type-post_type menu-item-object-page menu-item-343">
                                <Link href="/commercial-services/surveillance-camera-installation">{"Surveillance Camera Installation"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-334 menu-item menu-item-type-post_type menu-item-object-page menu-item-342">
                                <Link href="/commercial-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-337 menu-item menu-item-type-post_type menu-item-object-page menu-item-341">
                                <Link href="/commercial-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-306 menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-309">
                            <Link href="/residential-services">{"Residential Services"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-520 menu-item menu-item-type-post_type menu-item-object-page menu-item-546">
                                <Link href="/residential-services/new-build">{"New build"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-526 menu-item menu-item-type-post_type menu-item-object-page menu-item-547">
                                <Link href="/residential-services/service-upgrades">{"Service Upgrades"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-535 menu-item menu-item-type-post_type menu-item-object-page menu-item-544">
                                <Link href="/residential-services/exterior-lighting">{"Exterior Lighting"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-539 menu-item menu-item-type-post_type menu-item-object-page menu-item-545">
                                <Link href="/residential-services/interior-lighting">{"Interior Lighting"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-44 menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-44">
                            <Link href="/projects">{"Projects"}</Link>
                            <ul className="sub-menu">
                              <li className="et_pb_menu_page_id-402 menu-item menu-item-type-post_type menu-item-object-page menu-item-416">
                                <Link href="/projects/commercial">{"Commercial"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-430 menu-item menu-item-type-post_type menu-item-object-page menu-item-516">
                                <Link href="/projects/county-and-state">{"County & State"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-398 menu-item menu-item-type-post_type menu-item-object-page menu-item-418">
                                <Link href="/projects/health-fitness">{"Health & Fitness"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-404 menu-item menu-item-type-post_type menu-item-object-page menu-item-415">
                                <Link href="/projects/project-management">{"Project Management"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-406 menu-item menu-item-type-post_type menu-item-object-page menu-item-414">
                                <Link href="/projects/real-estate-development">{"Real Estate Development"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-408 menu-item menu-item-type-post_type menu-item-object-page menu-item-413">
                                <Link href="/projects/residential">{"Residential"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-354 menu-item menu-item-type-post_type menu-item-object-page menu-item-374">
                                <Link href="/projects/restaurant">{"Restaurant"}</Link>
                              </li>
                              <li className="et_pb_menu_page_id-410 menu-item menu-item-type-post_type menu-item-object-page menu-item-412">
                                <Link href="/projects/retail">{"Retail"}</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="et_pb_menu_page_id-45 menu-item menu-item-type-custom menu-item-object-custom menu-item-45">
                            <a href="#">{"FAQs"}</a>
                          </li>
                          <li className="et_pb_menu_page_id-46 menu-item menu-item-type-custom menu-item-object-custom menu-item-46">
                            <Link href={contactHref}>{"Contact"}</Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      {" "}
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <div className="et_pb_section et_pb_section_0 et_pb_with_background et_section_regular">
      <div className="et_pb_row et_pb_row_0">
        <div className="et_pb_column et_pb_column_4_4 et_pb_column_0 et_pb_css_mix_blend_mode_passthrough et-last-child">
          <div className="et_pb_module et_pb_heading et_pb_heading_0 et_pb_bg_layout_">
            <div className="et_pb_heading_container">
              <h1 className="et_pb_module_heading">Commercial Electrical Contractor in Connecticut</h1>
            </div>
          </div>
          <div className="et_pb_module et_pb_heading et_pb_heading_1 et_pb_bg_layout_">
            <div className="et_pb_heading_container">
              <p className="et_pb_module_heading hero-tagline">Professionalism, Consistency &amp; Integrity</p>
            </div>
          </div>
          <div className="hero-quote">
            <a href="#quote">Request a Commercial Quote</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedServices() {
  return (
    <div className="et_pb_section et_pb_section_1 et_section_regular">
      <div className="et_pb_row et_pb_row_1">
        <div className="et_pb_column et_pb_column_1_3 et_pb_column_1 et_pb_css_mix_blend_mode_passthrough">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_0 et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <Link href="/commercial-services/bucket-truck" aria-label="Bucket Truck">
                  <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                    <img loading="lazy" decoding="async" width="272" height="272" src="/media/icon_01_bucket-truck.png" alt="" srcSet="/media/icon_01_bucket-truck.png 272w, /media/icon_01_bucket-truck-150x150.png 150w" sizes="(max-width: 272px) 100vw, 272px" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-21" />
                  </span>
                </Link>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header">
                  <Link href="/commercial-services/bucket-truck">{"Bucket Truck"}</Link>
                </h4>
                <div className="et_pb_blurb_description">
                  <p>
                    <Link className="home-service-copy-link" href="/commercial-services/bucket-truck">Bucket truck service</Link>{" "}
                    gives our electricians access to elevated fixtures and hard-to-reach exterior wiring, including parking lot, site, and building lighting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="et_pb_column et_pb_column_1_3 et_pb_column_2 et_pb_css_mix_blend_mode_passthrough">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_1 et_clickable et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <Link href="/commercial-services" aria-label="Commercial Services">
                  <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                    <img loading="lazy" decoding="async" width="272" height="272" src="/media/icon_01_commercial-electric.png" alt="" srcSet="/media/icon_01_commercial-electric.png 272w, /media/icon_01_commercial-electric-150x150.png 150w" sizes="(max-width: 272px) 100vw, 272px" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-22" />
                  </span>
                </Link>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header">
                  <Link href="/commercial-services">{"Commercial Services"}</Link>
                </h4>
                <div className="et_pb_blurb_description">
                  <p>
                    We work with{" "}
                    <Link className="home-service-copy-link" href="/projects/project-management">general contractors, facility managers</Link>
                    {", and business owners on tenant fit-outs, "}
                    <Link className="home-service-copy-link" href="/commercial-services/new-build">new construction</Link>
                    {", "}
                    <Link className="home-service-copy-link" href="/commercial-services/service-upgrades">electrical service upgrades</Link>
                    {", and LED lighting retrofits across "}
                    <Link className="home-service-copy-link" href="/about?utm_source=openbot#proudly-serving-connecticut">Connecticut</Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="et_pb_column et_pb_column_1_3 et_pb_column_3 et_pb_css_mix_blend_mode_passthrough et-last-child">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_2 et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <Link href="/residential-services" aria-label="Residential Services">
                  <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                    <img loading="lazy" decoding="async" width="272" height="272" src="/media/icon_01_residential-electrical.png" alt="" srcSet="/media/icon_01_residential-electrical.png 272w, /media/icon_01_residential-electrical-150x150.png 150w" sizes="(max-width: 272px) 100vw, 272px" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-23" />
                  </span>
                </Link>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header">
                  <Link href="/residential-services">{"Residential Services"}</Link>
                </h4>
                <div className="et_pb_blurb_description">
                  <p>
                    Our{" "}
                    <Link className="home-service-copy-link" href="/residential-services">residential</Link>
                    {" electricians handle wiring for "}
                    <Link className="home-service-copy-link" href="/residential-services/new-build">new homes</Link>
                    {", "}
                    <Link className="home-service-copy-link" href="/residential-services/service-upgrades">electrical service upgrades</Link>
                    {", and "}
                    <Link className="home-service-copy-link" href="/residential-services/interior-lighting">interior</Link>
                    {" and "}
                    <Link className="home-service-copy-link" href="/residential-services/exterior-lighting">exterior lighting</Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhotoCarousel() {
  return (
    <div className="et_pb_section et_pb_section_2 et_pb_fullwidth_section et_section_regular">
      <div className="et_pb_module et_pb_fullwidth_code et_pb_fullwidth_code_0">
        <div className="et_pb_code_inner">
          <div id="metaslider-id-101" style={{"width": "100%"}} className="ml-slider-3-107-0 metaslider metaslider-flex metaslider-101 ml-slider has-carousel-mode ms-theme-default-base nav-hidden" role="region" aria-label="Electrical services photo carousel" tabIndex={0} data-height="380" data-width="380">
            <div id="metaslider_container_101">
              <div id="metaslider_101">
                <ul aria-live="off" className="slides">
                  <li className="slide-102 ms-image" aria-roledescription="slide" data-date="2026-03-31 08:31:08" data-filename="electrical-services-gallery01_07-380x380.jpg" data-slide-type="image">
                    <img loading="lazy" decoding="async" src="/media/electrical-services-gallery01_07-380x380.jpg" height="380" width="380" alt="Carousel Slideshow" className="slider-101 slide-102 msDefaultImage" title="Carousel Slideshow" />
                  </li>
                  <li className="slide-106 ms-image" aria-roledescription="slide" data-date="2026-03-31 08:31:19" data-filename="electrical-services-gallery01_05-380x380.jpg" data-slide-type="image">
                    <img loading="lazy" decoding="async" src="/media/electrical-services-gallery01_05-380x380.jpg" height="380" width="380" alt="Carousel Slideshow" className="slider-101 slide-106 msDefaultImage" title="Carousel Slideshow" />
                  </li>
                  <li className="slide-108 ms-image" aria-roledescription="slide" data-date="2026-03-31 08:31:25" data-filename="electrical-services-gallery01_04-380x380.jpg" data-slide-type="image">
                    <img loading="lazy" decoding="async" src="/media/electrical-services-gallery01_04-380x380.jpg" height="380" width="380" alt="Carousel Slideshow" className="slider-101 slide-108 msDefaultImage" title="Carousel Slideshow" />
                  </li>
                  <li className="slide-110 ms-image" aria-roledescription="slide" data-date="2026-03-31 08:31:30" data-filename="electrical-services-gallery01_02-380x380.jpg" data-slide-type="image">
                    <img loading="lazy" decoding="async" src="/media/electrical-services-gallery01_02-380x380.jpg" height="380" width="380" alt="Carousel Slideshow" className="slider-101 slide-110 msDefaultImage" title="Carousel Slideshow" />
                  </li>
                  <li className="slide-112 ms-image" aria-roledescription="slide" data-date="2026-03-31 08:31:35" data-filename="electrical-services-gallery01_03-380x380.jpg" data-slide-type="image">
                    <img loading="lazy" decoding="async" src="/media/electrical-services-gallery01_03-380x380.jpg" height="380" width="380" alt="Carousel Slideshow" className="slider-101 slide-112 msDefaultImage" title="Carousel Slideshow" />
                  </li>
                  <li className="slide-143 ms-image" aria-roledescription="slide" data-date="2026-04-01 10:38:36" data-filename="electrical-services-gallery01_01-380x380.jpg" data-slide-type="image">
                    <img loading="lazy" decoding="async" src="/media/electrical-services-gallery01_01-380x380.jpg" height="380" width="380" alt="Carousel Slideshow" className="slider-101 slide-143 msDefaultImage" title="Carousel Slideshow" />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompanyIntroduction() {
  return (
    <div className="et_pb_section et_pb_section_3 et_section_regular">
      <div className="et_pb_row et_pb_row_2">
        <div className="et_pb_column et_pb_column_1_2 et_pb_column_4 et_pb_css_mix_blend_mode_passthrough">
          <div className="et_pb_module et_pb_text et_pb_text_0 et_pb_text_align_left et_pb_bg_layout_light">
            <div className="et_pb_text_inner">
              <p className="isSelectedEnd">
                {"Your business depends on safe, reliable electrical systems to keep employees productive and customers satisfied. At Power Pros, our experienced team provides professional "}
                <strong>{"commercial electrical services throughout Connecticut."}</strong>
                {" We deliver dependable solutions for businesses of every size. Whether you need a trusted electrical contractor for a new construction project, a facility upgrade, or emergency electrical repairs including bucket trucks, we’re committed to providing quality workmanship, responsive service, and long-term value."}
              </p>
              <p>
                {"As a leading "}
                <strong>{"Connecticut commercial electrical contractor"}</strong>
                {", Power Pros specializes in commercial electrical installations, electrical panel upgrades, LED lighting installations & retrofits, tenant improvements, office build-outs, warehouse wiring, retail electrical systems, manufacturing facilities, circuit installations, dedicated equipment power, electrical troubleshooting, preventive maintenance and code compliance upgrades. Every project is completed by licensed electricians who understand the demands of commercial and residential properties and work efficiently to minimize downtime."}
              </p>
              <p>
                {"We proudly serve businesses across Connecticut, including "}
                <strong>{"Hartford, New Haven, Stamford, Bridgeport, Waterbury, Norwalk, Danbury, Greenwich, New Britain, Bristol, Meriden, Milford, West Hartford, Fairfield, Manchester, Hamden, Stratford, Shelton, and surrounding communities"}</strong>
                {"."}
              </p>
            </div>
          </div>
        </div>
        <div className="et_pb_column et_pb_column_1_2 et_pb_column_5 et_pb_css_mix_blend_mode_passthrough et-last-child">
          <div className="et_pb_module et_pb_text et_pb_text_1 et_pb_text_align_left et_pb_bg_layout_light">
            <div className="et_pb_text_inner">
              <p className="isSelectedEnd">{"Our commercial electricians work with business owners, facility managers, property management companies, developers, and general contractors to provide dependable electrical solutions that meet current National Electrical Code (NEC) standards and Connecticut regulations."}</p>
              <p className="isSelectedEnd">{"No matter the size of your project, Power Pros focuses on delivering safe installations, exceptional craftsmanship, honest communication, and reliable service from start to finish. We understand that electrical issues can disrupt your business, which is why we respond quickly and complete every project with attention to detail and a commitment to quality."}</p>
              <p>
                {"When you’re looking for a reliable "}
                <strong>{"commercial electrician in Connecticut"}</strong>
                {", contact Power Pros. As a CT based "}
                <strong>{"commercial electrical contractor you’ll find us in and around Hartford"}</strong>
                {", performing "}
                <strong>{"electrical service upgrades in New Haven"}</strong>
                {", "}
                <strong>{"county and state project electrician in Stamford. "}</strong>
                {"Our professional commercial electrical services are seen throughout Connecticut and our team is ready to serve you. Contact us today to request an estimate and discover why businesses across Connecticut trust us for dependable commercial electrical solutions."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceGrid() {
  return (
    <div className="et_pb_section et_pb_section_4 et_pb_with_background et_section_regular">
      <div className="et_pb_row et_pb_row_3 et_pb_equal_columns et_pb_gutters2">
        <Link href="/commercial-services/new-build" aria-labelledby="home-card-commercial-new-build" className="home-service-card-link et_pb_column et_pb_column_1_3 et_pb_column_6 et_pb_section_video_on_hover et_pb_css_mix_blend_mode_passthrough">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_3 et_pb_section_video_on_hover et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                  <img loading="lazy" decoding="async" width="138" height="137" src="/media/icon_02_new-build-commercial.png" alt="" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-136" />
                </span>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header" id="home-card-commercial-new-build">
                  {"New Build - Commercial"}
                </h4>
                <div className="et_pb_blurb_description">
                  <p>{"Apartment communities, Offices and Storefronts all benefit from profession-al planning and electrical services."}</p>
                </div>
              </div>
            </div>
          </div>
        </Link>
        <Link href="/commercial-services/service-upgrades" aria-labelledby="home-card-renovations" className="home-service-card-link et_pb_column et_pb_column_1_3 et_pb_column_7 et_pb_section_video_on_hover et_pb_css_mix_blend_mode_passthrough">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_4 et_pb_section_video_on_hover et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                  <img loading="lazy" decoding="async" width="138" height="137" src="/media/icon_02_renovations.png" alt="" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-139" />
                </span>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header" id="home-card-renovations">
                  <span>{"Renovations"}</span>
                </h4>
                <div className="et_pb_blurb_description">{"Add greater electical services to improve safety and service capabilities in commercial locations."}</div>
              </div>
            </div>
          </div>
        </Link>
        <Link href="/projects/project-management" aria-labelledby="home-card-project-management" className="home-service-card-link et_pb_column et_pb_column_1_3 et_pb_column_8 et_pb_section_video_on_hover et_pb_css_mix_blend_mode_passthrough et-last-child">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_5 et_pb_section_video_on_hover et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                  <img loading="lazy" decoding="async" width="138" height="137" src="/media/icon_02_projerct-management.png" alt="" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-138" />
                </span>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header" id="home-card-project-management">
                  <span>{"Project Management"}</span>
                </h4>
                <div className="et_pb_blurb_description">{"Our team can work with your contractors to ensure safe and reliable installation and schedules."}</div>
              </div>
            </div>
          </div>
        </Link>
      </div>
      <div className="et_pb_row et_pb_row_4 et_pb_equal_columns et_pb_gutters2">
        <Link href="/residential-services/new-build" aria-labelledby="home-card-residential-new-build" className="home-service-card-link et_pb_column et_pb_column_1_3 et_pb_column_9 et_pb_section_video_on_hover et_pb_css_mix_blend_mode_passthrough">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_6 et_pb_section_video_on_hover et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                  <img loading="lazy" decoding="async" width="138" height="137" src="/media/icon_02_new-build-residential.png" alt="" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-137" />
                </span>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header" id="home-card-residential-new-build">
                  <span>{"New Build - Residential"}</span>
                </h4>
                <div className="et_pb_blurb_description">{"New Homes require a reliable and safe electrical services for today’s de-manding lifestyles."}</div>
              </div>
            </div>
          </div>
        </Link>
        <div className="et_pb_column et_pb_column_1_3 et_pb_column_10 et_pb_section_video_on_hover et_pb_css_mix_blend_mode_passthrough">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_7 et_pb_section_video_on_hover et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                  <img loading="lazy" decoding="async" width="138" height="137" src="/media/icon_02_lighting-installation.png" alt="" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-135" />
                </span>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header">
                  <span>{"Lighting Installation"}</span>
                </h4>
                <div className="et_pb_blurb_description">
                  From the{" "}
                  <Link className="home-service-copy-link" href="/residential-services/interior-lighting">kitchen</Link>
                  {" to the "}
                  <Link className="home-service-copy-link" href="/commercial-services/exterior-lighting">parking lot</Link>
                  {", "}
                  <Link className="home-service-copy-link" href="/residential-services/interior-lighting">interior</Link>
                  {" and "}
                  <Link className="home-service-copy-link" href="/residential-services/exterior-lighting">exterior</Link>
                  {" installations for proper lighting."}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Link href="/commercial-services" aria-labelledby="home-card-tenant-improvements" className="home-service-card-link et_pb_column et_pb_column_1_3 et_pb_column_11 et_pb_section_video_on_hover et_pb_css_mix_blend_mode_passthrough et-last-child">
          <div className="et_pb_module et_pb_blurb et_pb_blurb_8 et_pb_section_video_on_hover et_pb_text_align_left et_pb_blurb_position_top et_pb_bg_layout_light">
            <div className="et_pb_blurb_content">
              <div className="et_pb_main_blurb_image">
                <span className="et_pb_image_wrap et_pb_only_image_mode_wrap">
                  <img loading="lazy" decoding="async" width="138" height="137" src="/media/icon_02_tenant-improvements.png" alt="" className="et-waypoint et_pb_animation_off et_pb_animation_off_tablet et_pb_animation_off_phone wp-image-140" />
                </span>
              </div>
              <div className="et_pb_blurb_container">
                <h4 className="et_pb_module_header" id="home-card-tenant-improvements">
                  <span>{"Tenant Improvements"}</span>
                </h4>
                <div className="et_pb_blurb_description">{"Renovate and improve commercial space for your business and your business tenants."}</div>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function QuoteForm() {
  return (
    <div className="et_pb_section et_pb_section_5 et_pb_with_background et_section_regular" id="quote">
      <div className="et_pb_row et_pb_row_5">
        <div className="et_pb_column et_pb_column_4_4 et_pb_column_12 et_pb_css_mix_blend_mode_passthrough et-last-child">
          <div className="et_pb_module et_pb_heading et_pb_heading_2 et_pb_bg_layout_">
            <div className="et_pb_heading_container">
              <h2 className="et_pb_module_heading">Get a Quote</h2>
            </div>
          </div>
          <div className="et_pb_module et_pb_code et_pb_code_0">
            <div className="et_pb_code_inner">
              <iframe className="quote-frame" id="JotFormIFrame-260903176695061" title="Power Pros quote request form" src="https://form.jotform.com/260903176695061?isIframeEmbed=1" style={{"minWidth": "100%", "maxWidth": "100%", "border": "none"}} scrolling="no"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectGallery() {
  return (
    <div className="et_pb_section et_pb_section_6 et_pb_with_background et_section_regular" id="projects">
      <div className="et_pb_row et_pb_row_6">
        <div className="et_pb_column et_pb_column_4_4 et_pb_column_13 et_pb_css_mix_blend_mode_passthrough et-last-child">
          <div className="et_pb_module et_pb_heading et_pb_heading_3 et_pb_bg_layout_">
            <div className="et_pb_heading_container">
              <h4 className="et_pb_module_heading">{"Projects"}</h4>
            </div>
          </div>
          <div className="et_pb_module et_pb_filterable_portfolio et_pb_filterable_portfolio_0 et_pb_portfolio et_pb_text_align_center et_pb_bg_layout_light et_pb_filterable_portfolio_grid clearfix" data-posts-number="100">
            <div className="et_pb_portfolio_filters clearfix">
              <ul className="clearfix">
                <li className="et_pb_portfolio_filter et_pb_portfolio_filter_all">
                  <a href="#" className="active" data-category-slug="all" role="button" aria-pressed="true">{"All"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="commercial" role="button" aria-pressed="false">{"Commercial"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="county-state" role="button" aria-pressed="false">{"County & State"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="health-and-fitness" role="button" aria-pressed="false">{"Health & Fitness"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="project-management" role="button" aria-pressed="false">{"Project Management"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="real-estate-development" role="button" aria-pressed="false">{"Real Estate Development"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="residential" role="button" aria-pressed="false">{"Residential"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="restaurant" role="button" aria-pressed="false">{"Restaurant"}</a>
                </li>
                <li className="et_pb_portfolio_filter">
                  <a href="#" data-category-slug="retail" role="button" aria-pressed="false">{"Retail"}</a>
                </li>
              </ul>
            </div>
            <div className="et_pb_portfolio_items_wrapper no_pagination">
              <div className="et_pb_portfolio_items">
                {" "}
                <div id="post-91" className="et_pb_portfolio_item et_pb_grid_item project_category_restaurant et_pb_filterable_portfolio_item_0_0 post-91 project type-project status-publish has-post-thumbnail hentry project_category-restaurant">
                  <Link href="/project/restaurant">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/projects_restaurant001-400x284.jpg" alt="Restaurant" className="" srcSet="/media/projects_restaurant001.jpg 479w, /media/projects_restaurant001-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
                <div id="post-93" className="et_pb_portfolio_item et_pb_grid_item project_category_retail project_category_storefronts et_pb_filterable_portfolio_item_0_1 post-93 project type-project status-publish has-post-thumbnail hentry project_category-retail project_category-storefronts">
                  <Link href="/project/storefronts">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/projects_storefront001-400x284.jpg" alt="Storefronts" className="" srcSet="/media/projects_storefront001.jpg 479w, /media/projects_storefront001-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
                <div id="post-90" className="et_pb_portfolio_item et_pb_grid_item project_category_real-estate-development et_pb_filterable_portfolio_item_0_2 post-90 project type-project status-publish has-post-thumbnail hentry project_category-real-estate-development">
                  <Link href="/project/real-estate-development">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/projects_real-estate001-400x284.jpg" alt="Real Estate Development" className="" srcSet="/media/projects_real-estate001.jpg 479w, /media/projects_real-estate001-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
                <div id="post-87" className="et_pb_portfolio_item et_pb_grid_item project_category_project-management et_pb_filterable_portfolio_item_0_3 post-87 project type-project status-publish has-post-thumbnail hentry project_category-project-management">
                  <Link href="/project/project-management">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/projects_project-management001-400x284.jpg" alt="Project Management" className="" srcSet="/media/projects_project-management001.jpg 479w, /media/projects_project-management001-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
                <div id="post-86" className="et_pb_portfolio_item et_pb_grid_item project_category_county-state project_category_industrial et_pb_filterable_portfolio_item_0_4 post-86 project type-project status-publish has-post-thumbnail hentry project_category-county-state project_category-industrial">
                  <Link href="/project/industrial">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/projects_industrial001-400x284.jpg" alt="Industrial" className="" srcSet="/media/projects_industrial001.jpg 479w, /media/projects_industrial001-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
                <div id="post-88" className="et_pb_portfolio_item et_pb_grid_item project_category_commercial project_category_office et_pb_filterable_portfolio_item_0_5 post-88 project type-project status-publish has-post-thumbnail hentry project_category-commercial project_category-office">
                  <Link href="/project/office">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/projects_office001-400x284.jpg" alt="Office" className="" srcSet="/media/projects_office001.jpg 479w, /media/projects_office001-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
                <div id="post-84" className="et_pb_portfolio_item et_pb_grid_item project_category_health-and-fitness et_pb_filterable_portfolio_item_0_6 post-84 project type-project status-publish has-post-thumbnail hentry project_category-health-and-fitness">
                  <Link href="/project/health-fitness">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/projects_health-fitness001-400x284.jpg" alt="Health &amp; Fitness" className="" srcSet="/media/projects_health-fitness001.jpg 479w, /media/projects_health-fitness001-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
                <div id="post-177" className="et_pb_portfolio_item et_pb_grid_item project_category_residential et_pb_filterable_portfolio_item_0_7 post-177 project type-project status-publish has-post-thumbnail hentry project_category-residential">
                  <Link href="/project/residential">
                    <span className="et_portfolio_image">
                      <img loading="lazy" decoding="async" src="/media/Electrical-wiring-work-construction-project-400x284.jpg" alt="Residential" className="" srcSet="/media/Electrical-wiring-work-construction-project.jpg 479w, /media/Electrical-wiring-work-construction-project-400x284.jpg 480w" sizes="(max-width:479px) 479px, 100vw " width="400" height="284" />
                      {" "}
                      <span className="et_overlay"></span>
                    {" "}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const { streetAddress, addressLocality, addressRegion, postalCode } = business.address;
  const facebookPage = business.social.facebook;
  const facebookFeed = new URL("https://www.facebook.com/plugins/page.php");
  facebookFeed.search = new URLSearchParams({
    href: facebookPage,
    tabs: "timeline",
    width: "280",
    height: "400",
    small_header: "true",
    adapt_container_width: "true",
    hide_cover: "false",
    show_facepile: "false",
  }).toString();

  return (
    <footer className="et-l et-l--footer">
      <div className="et_builder_inner_content et_pb_gutters3">
        <div className="et_pb_section et_pb_section_0_tb_footer et_pb_with_background et_section_regular">
          <div className="et_pb_with_border et_pb_row et_pb_row_0_tb_footer footer-with-feed">
            <div className="et_pb_column et_pb_column_1_4 et_pb_column_0_tb_footer et_pb_css_mix_blend_mode_passthrough">
              <div className="et_pb_module et_pb_image et_pb_image_0_tb_footer">
                <Link href="/">
                  <span className="et_pb_image_wrap">
                    <img loading="lazy" decoding="async" width="415" height="126" src="/media/PowerPros_logo01.png" alt="Power Pros Electrical Services" title="PowerPros_logo01" srcSet="/media/PowerPros_logo01.png 415w, /media/PowerPros_logo01-300x91.png 300w" sizes="(max-width: 415px) 100vw, 415px" className="wp-image-12" />
                  </span>
                </Link>
              </div>
              <div className="et_pb_module et_pb_text et_pb_text_0_tb_footer et_pb_text_align_left et_pb_bg_layout_light">
                <div className="et_pb_text_inner">
                  {streetAddress}<br />
                  <span style={{ whiteSpace: "nowrap" }}>{`${addressLocality}, ${addressRegion} ${postalCode}`}</span>
                </div>
              </div>
              <div className="et_pb_module et_pb_text et_pb_text_1_tb_footer et_clickable et_pb_text_align_left et_pb_bg_layout_light">
                <div className="et_pb_text_inner">Phone: {business.phone.display}</div>
              </div>
              <div className="et_pb_module et_pb_code et_pb_code_0_tb_footer">
                <div className="et_pb_code_inner">
                  <ul className="footer_social__list">
                    <li>
                      <a href={facebookPage} target="_blank" rel="noopener noreferrer">
                        <img decoding="async" src="/media/icon_social_fb.png" alt="Power Pros on Facebook" />
                      </a>
                    </li>
                    <li>
                      <a href={business.social.instagram} target="_blank" rel="noopener noreferrer">
                        <img decoding="async" src="/media/icon_social_instagram.svg" alt="Instagram" />
                      </a>
                    </li>
                    <li>
                      <a href={business.social.tiktok} target="_blank" rel="noopener noreferrer">
                        <img decoding="async" src="/media/icon_social_tiktok.svg" alt="TikTok" />
                      </a>
                    </li>
                    <li className="footer-social-review">
                      <a href="#">
                        <img decoding="async" src="/media/give-a-google-review.png" alt="Give a Google review" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="et_pb_column et_pb_column_1_4 et_pb_column_1_tb_footer et_pb_css_mix_blend_mode_passthrough">
              <div className="et_pb_module et_pb_heading et_pb_heading_0_tb_footer et_pb_bg_layout_">
                <div className="et_pb_heading_container">
                  <h4 className="et_pb_module_heading">{"main links"}</h4>
                </div>
              </div>
              <div className="et_pb_module et_pb_text et_pb_text_2_tb_footer footer__list et_pb_text_align_left et_pb_bg_layout_light">
                <div className="et_pb_text_inner">
                  <ul className="arrow-list">
                    <li>
                      <Link href="/">{"Home"}</Link>
                    </li>
                    <li><Link href="/about">{"About"}</Link></li>
                    <li>
                      <Link href="/commercial-services">{"Commercial Services"}</Link>
                    </li>
                    <li>
                      <Link href="/residential-services">{"Residential Services"}</Link>
                    </li>
                    <li><Link href="/projects">Projects</Link></li>
                    <li>{"FAQs"}</li>
                    <li>{"Careers"}</li>
                    <li><Link href="/#quote">Contact</Link></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="et_pb_column et_pb_column_1_4 et_pb_column_2_tb_footer et_pb_css_mix_blend_mode_passthrough">
              <div className="et_pb_module et_pb_heading et_pb_heading_1_tb_footer et_pb_bg_layout_">
                <div className="et_pb_heading_container">
                  <h4 className="et_pb_module_heading">{"OUR WORK"}</h4>
                </div>
              </div>
              <div className="et_pb_module et_pb_text et_pb_text_3_tb_footer footer__list et_pb_text_align_left et_pb_bg_layout_light">
                <div className="et_pb_text_inner">
                  <ul className="arrow-list">
                    <li><Link href="/projects/commercial">Commercial</Link></li>
                    <li><Link href="/projects/county-and-state">County & State</Link></li>
                    <li><Link href="/projects/health-fitness">Health & Fitness</Link></li>
                    <li><Link href="/project_category/lighting">Lighting</Link></li>
                    <li><Link href="/projects/project-management">Project Management</Link></li>
                    <li><Link href="/projects/real-estate-development">Real Estate Development</Link></li>
                    <li><Link href="/projects/residential">Residential</Link></li>
                    <li><Link href="/projects/restaurant">Restaurant</Link></li>
                    <li><Link href="/projects/retail">Retail</Link></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="footer-facebook-feed">
              <iframe
                src={facebookFeed.href}
                title="Power Pros Electrical Services Facebook feed"
                width={280}
                height={400}
                loading="lazy"
                allow="autoplay 'none'"
              />
              <a href={facebookPage} target="_blank" rel="noopener noreferrer">
                View on Facebook
              </a>
            </div>
          </div>
          <div className="et_pb_row et_pb_row_1_tb_footer">
            <div className="et_pb_column et_pb_column_1_3 et_pb_column_4_tb_footer et_pb_css_mix_blend_mode_passthrough">
              <div className="et_pb_module et_pb_text et_pb_text_4_tb_footer et_pb_text_align_left et_pb_bg_layout_light">
                <div className="et_pb_text_inner">
                  <ul style={{"padding": "0", "display": "flex", "gap": "16px"}}>
                    <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                    <li><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></li>
                    <li><Link href="/sitemap.xml" prefetch={false}>Sitemap</Link></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="et_pb_column et_pb_column_2_3 et_pb_column_5_tb_footer et_pb_css_mix_blend_mode_passthrough et-last-child">
              <div className="et_pb_module et_pb_text et_pb_text_5_tb_footer et_pb_text_align_left et_pb_bg_layout_light">
                <div className="et_pb_text_inner">{"©2026 Power Pros Electrical Services, LLC. All Rights Reserved. Hosted by Sparrow Digital Marketing"}</div>
              </div>
            </div>
          </div>
        </div>
      {" "}
      </div>
    </footer>
  );
}
