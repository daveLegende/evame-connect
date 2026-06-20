export const styles = `.container {
  margin-bottom: 24px;
}

.label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: #CC2B2B;
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}

.wrapper {
  position: relative;
  border-radius: 50px;
  background: #e8e8e8;
  box-shadow: inset 6px 6px 14px #c5c5c5, inset -6px -6px 14px #ffffff;
  display: flex;
  align-items: center;
}

.input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  padding: 14px 20px;
  font-size: 0.9rem;
  color: #333;
  border-radius: 50px;
  box-sizing: border-box;
  width: 100%;
}

.input::placeholder {
  color: #bbb;
}

.input.withIcon {
  padding-left: 48px;
}

.input.error {
  box-shadow: inset 0 0 0 2px #CC2B2B;
}

.icon {
  position: absolute;
  left: 16px;
  color: #999;
  display: flex;
  align-items: center;
}

.toggleButton {
  background: none;
  border: none;
  cursor: pointer;
  color: #aaa;
  display: flex;
  align-items: center;
  padding: 0 16px;
  flex-shrink: 0;
}

.toggleButton:hover {
  color: #666;
}

.errorMessage {
  display: block;
  margin-top: 6px;
  font-size: 0.8rem;
  color: #CC2B2B;
}`;
