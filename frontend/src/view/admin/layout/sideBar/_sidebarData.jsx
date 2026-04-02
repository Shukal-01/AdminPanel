import dashboardImg from "../../../../assets/icons/dashboard.png";
import adminImg from "../../../../assets/icons/admins.png";
// import departments from "../../../../assets/icons/departments.png";
// import specializations from "../../../../assets/icons/starFent.png";
// import serviceprovidertype from "../../../../assets/icons/medicalServices.png";
// import medicalservices from "../../../../assets/icons/medicalServices.png";
// import countries from "../../../../assets/icons/country.png";
// import states from "../../../../assets/icons/doubleRightTag.png";
// import city from "../../../../assets/icons/doubleRightTag.png";
// import contactrequests from "../../../../assets/icons/webPanel.png";
// import WebPanel from "../../../../assets/icons/webPanel.png";
// import appPanel from "../../../../assets/icons/phonePanel.png";

export const sideBarData = [
  {
    name: "Dashboard",
    to: "/admin/dashboard",
    icon: dashboardImg,
  },
  {
    name: "Admin / User",
    to: "/admin/subadmin",
    icon: adminImg,
  },  

  //  {
  //   name: "Academy",
  //   icon: departments,
  //   dropDown: [
  //     {
  //       name: "Education Categories",
  //       to: "/admin/education-categories",
  //       icon: departments,
  //     }, 
  //   ],
  // },
  // ------ location ------

  
  // {
  //   name: "Locations",
  //   icon: countries,
  //   dropDown: [
  //     {
  //       name: "Countries",
  //       to: "/admin/countries",
  //       icon: states,
  //     },
  //     {
  //       name: "States",
  //       to: "/admin/states",
  //       icon: states,
  //     },
  //     {
  //       name: "City",
  //       to: "/admin/city",
  //       icon: city,
  //     },
  //   ],
  // },

  // ------ location ------

  // =============== for reference _ dont delete =================
  // {
  //   name: "All",
  //   icon: WebPanel,
  //   dropDown: [
  //     {
  //       name: "Events",
  //       to: "/admin/events",
  //       icon: appPanel,
  //     },
  //     {
  //       name: "Events",
  //       to: "/admin/events",
  //       icon: appPanel,
  //     },
  //   ],
  // },

  // {
  //     name: 'Page2',
  //     to: '/admin/page2',
  //     icon: dashboardImg,
  // }
  // ---------------------------------------
];
