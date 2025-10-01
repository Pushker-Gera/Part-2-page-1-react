import React from 'react'

const Container1 = () => {
  return (
      <div class="container">
          <div class="nav-container">
              <div class="flex">
                  <div class="logo-box">
                      <a class="logo">Startup</a>
                      <a class="logo">3</a>
                  </div>
                  <input type="checkbox" id="menu-icon" hidden/>
                      <label for="menu-icon">
                          <span></span>
                          <span></span>
                          <span></span>
                      </label>
                      <div class="menu-links">
                          <nav class="flex navbar">
                              <div class="left-flex-box">
                                  <div class="dropdown">
                                      <div class="Products">
                                          <a href="" class="navlinks">Products</a>
                                          <svg width="13" height="8" viewBox="0 0 13 8" fill="none"
                                              xmlns="http://www.w3.org/2000/svg">
                                              <path
                                                  d="M12.072 1.80483C12.072 1.71554 12.0273 1.61509 11.9604 1.54813L11.4023 0.990094C11.3354 0.92313 11.2349 0.878487 11.1456 0.878487C11.0564 0.878487 10.9559 0.92313 10.889 0.990094L6.50279 5.37626L2.11663 0.990094C2.04967 0.92313 1.94922 0.878487 1.85993 0.878487C1.75949 0.878487 1.6702 0.92313 1.60324 0.990094L1.0452 1.54813C0.978237 1.61509 0.933594 1.71554 0.933594 1.80483C0.933594 1.89411 0.978237 1.99456 1.0452 2.06152L6.24609 7.26242C6.31306 7.32938 6.4135 7.37402 6.50279 7.37402C6.59208 7.37402 6.69252 7.32938 6.75949 7.26242L11.9604 2.06152C12.0273 1.99456 12.072 1.89411 12.072 1.80483Z"
                                                  fill="#151439" fill-opacity="0.4" />
                                          </svg>
                                          <div class="dropdown-menu">
                                              <ul>
                                                  <li>Computers</li>
                                                  <li>Industrial Machines</li>
                                                  <li>Hardware Material</li>
                                              </ul>
                                          </div>
                                      </div>
                                  </div>
                                  <a href="" class="navlinks">Pricing</a>
                                  <a href="" class="navlinks">Community</a>
                              </div>
                              <div class="right-flex-box">
                                  <a href="" class="navlinks">API</a>
                                  <a href="" class="navlinks">Help</a>
                                  <a href="" class="navlinks">Login</a>
                              </div>
                          </nav>
                      </div>
                      <button class="sign-up">Sign up</button>
              </div>
          </div>
      </div>
  )
}

export default Container1