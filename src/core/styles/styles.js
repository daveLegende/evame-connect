// src/presentation/styles/loginStyles.ts
export const loginStyles = `
  @keyframes spin { to { transform: rotate(360deg); } }
  input::placeholder { color: #ccc; }
  input:focus { outline: none; }

  .login-card {
    background: #e8e8e8;
    border-radius: 24px;
    padding: 32px 36px;
    padding-top: 70px;
    width: 100%;
    max-width: 400px;
    position: relative;
    margin-top: 40px;
    box-shadow:
      8px 8px 20px rgba(163, 163, 163, 0.55),
      -8px -8px 20px rgba(255, 255, 255, 0.75);
  }

  .login-avatar {
    position: absolute;
    top: -40px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: #e8e8e8;
    padding: 5px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow:
      6px 6px 14px rgba(163, 163, 163, 0.55),
      -6px -6px 14px rgba(255, 255, 255, 0.75);
  }

  .login-avatar-inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.04);
  }
`;
