import React, { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import {
  FiHome,
  FiClock,
  FiFolder,
  FiBell,
  FiSearch,
  FiAward,
  FiCalendar,
  FiCheckSquare,
} from "react-icons/fi";
import Notice from "../Notice";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Timetable from "./Timetable";
import Material from "./Material";
import StudentFinder from "./StudentFinder";
import Profile from "./Profile";
import Marks from "./AddMarks";
import Exam from "../Exam";
import MarkAttendance from "./MarkAttendance";
import DashboardShell from "../../components/DashboardShell";

const MENU_ITEMS = [
  { id: "home", label: "Home", icon: FiHome, component: null },
  { id: "timetable", label: "Timetable", icon: FiClock, component: Timetable },
  { id: "material", label: "Materials", icon: FiFolder, component: Material },
  { id: "notice", label: "Notices", icon: FiBell, component: Notice },
  { id: "student info", label: "Student finder", icon: FiSearch, component: StudentFinder },
  { id: "marks", label: "Marks", icon: FiAward, component: Marks },
  { id: "exam", label: "Exams", icon: FiCalendar, component: Exam },
  { id: "attendance", label: "Attendance", icon: FiCheckSquare, component: MarkAttendance },
];

const Home = () => {
  const [selectedMenu, setSelectedMenu] = useState("home");
  const [profileData, setProfileData] = useState(null);
  const dispatch = useDispatch();
  const userToken = localStorage.getItem("userToken");

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axiosWrapper.get("/faculty/my-details", {
          headers: { Authorization: `Bearer ${userToken}` },
        });

        if (response.data.success) {
          setProfileData(response.data.data);
          dispatch(setUserData(response.data.data));
        }
      } catch (error) {
        toast.error("Failed to load profile");
      }
    };

    fetchUserDetails();
  }, [dispatch, userToken]);

  const renderContent = () => {
    if (selectedMenu === "home" && profileData) {
      return <Profile profileData={profileData} />;
    }

    const menuItem = MENU_ITEMS.find((item) => item.id === selectedMenu);
    if (menuItem && menuItem.component) {
      const Component = menuItem.component;
      return <Component />;
    }

    return null;
  };

  return (
    <>
      <DashboardShell
        menuItems={MENU_ITEMS}
        selectedId={selectedMenu}
        onSelect={setSelectedMenu}
      >
        {renderContent()}
      </DashboardShell>
      <Toaster position="bottom-center" />
    </>
  );
};

export default Home;
