// src/DemoPages/UserPages/Login/index.js
import React, { Fragment, Component } from "react";
import Slider from "react-slick";
import bg1 from "../../../assets/utils/images/originals/city.jpg";
import bg2 from "../../../assets/utils/images/originals/citydark.jpg";
import bg3 from "../../../assets/utils/images/originals/citynights.jpg";
import { Col, Row, Button, Form, FormGroup, Label, Input } from "reactstrap";
import { login } from "../../../api/auth";

export default class Login extends Component {
  state = {
    username: "",
    password: "",
    keep: false,
    loading: false,
  };

  onChange = (e) => {
    const { name, value, type, checked } = e.target;
    this.setState({ [name]: type === "checkbox" ? checked : value });
  };

  onSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = this.state;
    this.setState({ loading: true });
    try {
      await login(username, password);
      // Đăng nhập xong → sang trang Templates
      window.location.hash = "#/apps/templates";
    } catch (err) {
      alert("Đăng nhập thất bại. Kiểm tra lại tài khoản hoặc API URL/CORS.");
    } finally {
      this.setState({ loading: false });
    }
  };

  render() {
    const { username, password, keep, loading } = this.state;

    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      arrows: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      fade: true,
      initialSlide: 0,
      autoplay: true,
      adaptiveHeight: true,
    };

    return (
      <Fragment>
        <div className="h-100">
          <Row className="h-100 g-0">
            <Col lg="4" className="d-none d-lg-block">
              <div className="slider-light">
                <Slider {...settings}>
                  <div className="h-100 d-flex justify-content-center align-items-center bg-plum-plate">
                    <div
                      className="slide-img-bg"
                      style={{ backgroundImage: `url(${bg1})` }}
                    />
                    <div className="slider-content">
                      <h3>Perfect Balance</h3>
                      <p>
                        ArchitectUI is like a dream. Some think it's too good to
                        be true! Extensive collection of unified React Bootstrap
                        Components and Elements.
                      </p>
                    </div>
                  </div>

                  <div className="h-100 d-flex justify-content-center align-items-center bg-premium-dark">
                    <div
                      className="slide-img-bg"
                      style={{ backgroundImage: `url(${bg3})` }}
                    />
                    <div className="slider-content">
                      <h3>Scalable, Modular, Consistent</h3>
                      <p>
                        Easily exclude the components you don't require.
                        Lightweight, consistent Bootstrap based styles across
                        all elements and components
                      </p>
                    </div>
                  </div>

                  <div className="h-100 d-flex justify-content-center align-items-center bg-sunny-morning">
                    <div
                      className="slide-img-bg opacity-6"
                      style={{ backgroundImage: `url(${bg2})` }}
                    />
                    <div className="slider-content">
                      <h3>Complex, but lightweight</h3>
                      <p>
                        We've included a lot of components that cover almost all
                        use cases for any type of application.
                      </p>
                    </div>
                  </div>
                </Slider>
              </div>
            </Col>

            <Col
              lg="8"
              md="12"
              className="h-100 d-flex bg-white justify-content-center align-items-center"
            >
              <Col lg="9" md="10" sm="12" className="mx-auto app-login-box">
                <div className="app-logo" />
                <h4 className="mb-0">
                  <div>Welcome back,</div>
                  <span>Please sign in to your account.</span>
                </h4>
                <h6 className="mt-3">
                  No account?{" "}
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="text-primary"
                  >
                    Sign up now
                  </a>
                </h6>

                <Row className="divider" />

                <div>
                  <Form onSubmit={this.onSubmit}>
                    <Row>
                      <Col md={6}>
                        <FormGroup>
                          <Label for="loginUsername">Username</Label>
                          <Input
                            id="loginUsername"
                            name="username"
                            type="text"
                            placeholder="Username..."
                            value={username}
                            onChange={this.onChange}
                          />
                        </FormGroup>
                      </Col>
                      <Col md={6}>
                        <FormGroup>
                          <Label for="loginPassword">Password</Label>
                          <Input
                            id="loginPassword"
                            name="password"
                            type="password"
                            placeholder="Password..."
                            value={password}
                            onChange={this.onChange}
                          />
                        </FormGroup>
                      </Col>
                    </Row>

                    <FormGroup check>
                      <Input
                        type="checkbox"
                        name="keep"
                        id="keepLogin"
                        checked={keep}
                        onChange={this.onChange}
                      />
                      <Label for="keepLogin" check>
                        Keep me logged in
                      </Label>
                    </FormGroup>

                    <Row className="divider" />

                    <div className="d-flex align-items-center">
                      <div className="ms-auto">
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="btn-lg btn btn-link"
                        >
                          Recover Password
                        </a>{" "}
                        <Button color="primary" size="lg" type="submit" disabled={loading}>
                          {loading ? "Signing in..." : "Login to Dashboard"}
                        </Button>
                      </div>
                    </div>
                  </Form>
                </div>
              </Col>
            </Col>
          </Row>
        </div>
      </Fragment>
    );
  }
}
