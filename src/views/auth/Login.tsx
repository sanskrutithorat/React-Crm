import { useState } from "react";
import { Link } from "react-router-dom";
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

// import "./auth.scss";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password });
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

            {/* EMAIL */}
            <FormGroup className="auth-form-group">
              <Label className="auth-label">Email</Label>
              <Input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="auth-input"
                required
              />
            </FormGroup>

            {/* PASSWORD */}
            <FormGroup className="auth-form-group">
              <Label className="auth-label">Password</Label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
                required
              />
            </FormGroup>

            {/* BUTTON */}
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