import React from 'react'

const Container2 = (props) => {
  return (
      <div class="container">
          <div class="row">
              <div class="col-6 col-lg-12">
                  <div class="card-1">
                      <h1 class="heading">{props.heading}</h1>
                      <div class="form-box">
                          <form>
                              <input type="text" id="email" placeholder="Your email" />
                              <input type="password" id="password" placeholder="Your password"/>
                                  <button class="sign-in">Sign In</button>
                          </form>
                          <p class="para-1">{props.para_1}</p>
                      </div>
                  </div>
              </div>
              <div class="col-6 col-lg-12">
                  <div class="card-2">
                          <iframe class="vedio" width="560" height="315"
                              src="https://www.youtube.com/embed/HcOc7P5BMi4?si=ULp6bc9VCz3Lf23Y"
                              title="YouTube video player" frameborder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                      <p class="para-2">{props.para_2}</p>
                  </div>
              </div>
          </div>
      </div>
  )
}

export default Container2