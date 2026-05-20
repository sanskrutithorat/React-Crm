import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

import {
  Button,
  Card,
  CardBody,
  CardTitle,
  Form,
  FormGroup,
  Input,
  Label,
} from "reactstrap";

import AuthService from "../../services/auth.service";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const [, setCookie] = useCookies(["access_token", "refresh_token"]);
  const { setAuth } = useAuth();

  const authService = AuthService();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await authService().login({
        email,
        password,
      });

      const data = response.data;

      const accessToken = data.access;
      const refreshToken = data.refresh;

      // store cookies
      setCookie("access_token", accessToken, { path: "/" });
      setCookie("refresh_token", refreshToken, { path: "/" });

      // update auth state
      setAuth({
        accessToken,
        refreshToken,
      });

      // redirect
      navigate("/");
    } catch (error) {
      console.log("Login failed:", error);
    }
  };

  return (
    <div className="auth-page">
      <Card className="auth-card">
        <CardBody className="auth-card-body">
          <CardTitle tag="h4" className="auth-title">
            Welcome back
          </CardTitle>

          <p className="auth-subtitle">
            Sign in to continue to your dashboard
          </p>

          <Form onSubmit={handleSubmit}>
            <FormGroup className="auth-form-group">
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </FormGroup>

            <FormGroup className="auth-form-group">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </FormGroup>

            <Button className="auth-button" block>
              Login
            </Button>
          </Form>

          <div className="auth-footer">
            <Link to="/auth/reset-password">
              Forgot password?
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default Login;