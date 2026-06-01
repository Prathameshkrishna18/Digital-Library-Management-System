function ForgotPassword() {

  return (

    <div className="form-container">

      <form className="glass-form">

        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter Email"
        />

        <button>
          Send Reset Link
        </button>

      </form>

    </div>

  );
}

export default ForgotPassword;