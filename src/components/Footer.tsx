const Footer = () => {
  return (
    <footer className="bg-footer border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-28 h-28 bg-card border border-border rounded-lg flex items-center justify-center p-2">
            {/* QR Code placeholder */}
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="100" height="100" fill="white" />
              {/* QR Code pattern */}
              <rect x="10" y="10" width="25" height="25" fill="currentColor" className="text-foreground" />
              <rect x="65" y="10" width="25" height="25" fill="currentColor" className="text-foreground" />
              <rect x="10" y="65" width="25" height="25" fill="currentColor" className="text-foreground" />
              <rect x="15" y="15" width="15" height="15" fill="white" />
              <rect x="70" y="15" width="15" height="15" fill="white" />
              <rect x="15" y="70" width="15" height="15" fill="white" />
              <rect x="18" y="18" width="9" height="9" fill="currentColor" className="text-foreground" />
              <rect x="73" y="18" width="9" height="9" fill="currentColor" className="text-foreground" />
              <rect x="18" y="73" width="9" height="9" fill="currentColor" className="text-foreground" />
              {/* Random dots for QR effect */}
              <rect x="40" y="10" width="5" height="5" fill="currentColor" className="text-foreground" />
              <rect x="50" y="15" width="5" height="5" fill="currentColor" className="text-foreground" />
              <rect x="45" y="25" width="5" height="5" fill="currentColor" className="text-foreground" />
              <rect x="40" y="40" width="20" height="20" fill="currentColor" className="text-foreground" />
              <rect x="45" y="45" width="10" height="10" fill="white" />
              <rect x="65" y="45" width="5" height="5" fill="currentColor" className="text-foreground" />
              <rect x="75" y="55" width="5" height="5" fill="currentColor" className="text-foreground" />
              <rect x="10" y="45" width="5" height="5" fill="currentColor" className="text-foreground" />
              <rect x="20" y="50" width="5" height="5" fill="currentColor" className="text-foreground" />
              <rect x="70" y="70" width="10" height="10" fill="currentColor" className="text-foreground" />
              <rect x="80" y="80" width="10" height="10" fill="currentColor" className="text-foreground" />
            </svg>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-lg font-medium text-foreground">
              Baixe o{" "}
              <span className="text-primary font-bold">CARBORIDE</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
