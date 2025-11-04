// src/DemoPages/UserPages/LoginBoxed/index.js
import React, { Fragment, useState } from "react";
import { Col, Row, Button, Form, FormGroup, Label, Input } from "reactstrap";
import { login } from "../../../api/auth";

const LoginBoxed = () => {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [keep, setKeep] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(u, p);
      window.location.hash = "#/apps/templates";
    } catch (err) {
      alert("Đăng nhập thất bại. Kiểm tra lại tài khoản hoặc API URL/CORS.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fragment>
      <div className="h-100 bg-plum-plate bg-animation">
        <div className="d-flex h-100 justify-content-center align-items-center">
          <Col md="8" className="mx-auto app-login-box">
            <div className="app-logo-inverse mx-auto mb-3" />
            <div className="modal-dialog w-100 mx-auto">
              <div className="modal-content">
                <div className="modal-body">
                  <div className="h5 modal-title text-center">
                    <h4 className="mt-2">
                      <div>Welcome back,</div>
                      <span>Please sign in to your account below.</span>
                    </h4>
                  </div>

                  <Form onSubmit={onSubmit}>
                    <Row form="true">
                      <Col md={12}>
                        <FormGroup>
                          <Label for="boxedUsername" className="visually-hidden">
                            Username
                          </Label>
                          <Input
                            id="boxedUsername"
                            type="text"
                            placeholder="Username..."
                            value={u}
                            onChange={(e) => setU(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                      <Col md={12}>
                        <FormGroup>
                          <Label for="boxedPassword" className="visually-hidden">
                            Password
                          </Label>
                          <Input
                            id="boxedPassword"
                            type="password"
                            placeholder="Password..."
                            value={p}
                            onChange={(e) => setP(e.target.value)}
                          />
                        </FormGroup>
                      </Col>
                    </Row>

                    <FormGroup check>
                      <Input
                        type="checkbox"
                        id="boxedKeep"
                        checked={keep}
                        onChange={(e) => setKeep(e.target.checked)}
                      />
                      <Label for="boxedKeep" check>
                        Keep me logged in
                      </Label>
                    </FormGroup>

                    <div className="divider" />
                    <h6 className="mb-0">
                      No account?{" "}
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="text-primary"
                      >
                        Sign up now
                      </a>
                    </h6>

                    <div className="modal-footer clearfix px-0 pt-4">
                      <div className="float-start">
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="btn-lg btn btn-link"
                        >
                          Recover Password
                        </a>
                      </div>
                      <div className="float-end">
                        <Button color="primary" size="lg" type="submit" disabled={loading}>
                          {loading ? "Signing in..." : "Login to Dashboard"}
                        </Button>
                      </div>
                    </div>
                  </Form>
                </div>
              </div>
            </div>

            <div className="text-center text-white opacity-8 mt-3">
              Copyright &copy; ArchitectUI 2023
            </div>
          </Col>
        </div>
      </div>
    </Fragment>
  );
};

export default LoginBoxed;
