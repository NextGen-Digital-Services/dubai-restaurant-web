import React from 'react';

export default function Button({ children, variant = 'primary', onClick, href, style }) {
  const className = `btn btn-${variant}`;

  const renderStyle = () => (
    <style dangerouslySetInnerHTML={{ __html: `
      .btn {
        font-family: var(--font-body);
        font-size: 0.8rem;
        font-weight: 500;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        padding: 1rem 2.5rem;
        border-radius: 0;
        border: none;
        cursor: pointer;
        transition: var(--transition-base);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        box-sizing: border-box;
      }

      .btn-primary {
        background-color: var(--color-gold);
        color: var(--color-black);
      }

      .btn-primary:hover {
        background-color: var(--color-gold-light);
        transform: translateY(-2px);
      }

      .btn-ghost {
        background-color: transparent;
        color: var(--color-white);
        border: 1px solid var(--color-white);
      }

      .btn-ghost:hover {
        background-color: var(--color-white);
        color: var(--color-black);
        transform: translateY(-2px);
      }
    `}} />
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={className} style={style}>
        {renderStyle()}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className} style={style} type="button">
      {renderStyle()}
      {children}
    </button>
  );
}
