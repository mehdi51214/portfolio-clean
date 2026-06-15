const ServiceSidebar = () => {

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div className="space-y-5 text-sm font-medium">

      <p onClick={() => scrollTo("hero")} className="cursor-pointer hover:text-emerald-600">
        Overview
      </p>

      <p onClick={() => scrollTo("included")} className="cursor-pointer hover:text-emerald-600">
        What's Included
      </p>

      <p onClick={() => scrollTo("tech")} className="cursor-pointer hover:text-emerald-600">
        Technologies
      </p>

      <p onClick={() => scrollTo("process")} className="cursor-pointer hover:text-emerald-600">
        Process
      </p>

      <p onClick={() => scrollTo("industries")} className="cursor-pointer hover:text-emerald-600">
        Industries
      </p>

    </div>
  );
};

export default ServiceSidebar;