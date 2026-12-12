import React from "react";
import "react-modal-video/css/modal-video.min.css";
import "../assets/css/animate.min.css";
import "../assets/css/bootstrap.min.css";
import "../assets/css/font-awesome.min.css";
import "../assets/plugins/dimon-icons/style.css";
import "../assets/css/style.css";
import "../assets/css/responsive.css";

const Layout = (props) => {
  React.useEffect(() => {
    if (props.pageTitle) document.title = props.pageTitle;
  }, [props.pageTitle]);

  return <div className="page-wrapper">{props.children}</div>;
};
export default Layout;
