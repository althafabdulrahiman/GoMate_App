const Footer = () => {
  return (
    <footer className="gm-footer">
      <div className="container">
        <form action="">
          <div className="row g-2 align-items-center justify-content-center">
            <div className="col-12 col-md-auto text-center">
              <strong className="gm-gold-text">Comment</strong>
            </div>
            <div className="col-12 col-sm col-md-5">
              <input type="text" className="form-control" placeholder="Write a comment" />
            </div>
            <div className="col-12 col-sm-auto">
              <button type="submit" className="btn gm-btn-outline w-100">
                Subscribe
              </button>
            </div>
          </div>
        </form>
        <p
          className="text-center mb-0 mt-3"
          style={{ fontSize: "0.8rem", color: "var(--gm-text-muted)" }}
        >
          © {new Date().getFullYear()} GoMate
        </p>
      </div>
    </footer>
  );
};
export default Footer;
