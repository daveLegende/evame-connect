export const styles = `
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 50px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Variants */
.primary {
  background: #CC2B2B;
  color: #fff;
  box-shadow: 4px 4px 8px #b52525, -2px -2px 6px #e05050;
}

.primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 6px 6px 12px #b52525, -4px -4px 8px #e05050;
}

.primary:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: inset 3px 3px 6px #a02020;
}

.primary:disabled {
  background: #e88080;
  box-shadow: inset 3px 3px 6px #a02020;
}

.secondary {
  background: transparent;
  color: #CC2B2B;
  box-shadow: 4px 4px 8px #c5c5c5, -4px -4px 8px #ffffff;
}

.outline {
  background: transparent;
  color: #CC2B2B;
  border: 2px solid #CC2B2B;
  box-shadow: none;
}

/* Sizes */
.sm {
  padding: 8px 16px;
  font-size: 0.75rem;
}

.md {
  padding: 15px 24px;
  font-size: 0.95rem;
}

.lg {
  padding: 18px 32px;
  font-size: 1.1rem;
}

.fullWidth {
  width: 100%;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}`;
