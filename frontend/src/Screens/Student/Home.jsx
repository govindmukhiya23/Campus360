import React, { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import {
  FiHome,
  FiClock,
  FiFolder,
  FiBell,
  FiCalendar,
  FiAward,
  FiCheckSquare,
  FiMessageSquare,
} from "react-icons/fi";
import Notice from "../Notice";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Timetable from "./Timetable";
import Material from "./Material";
import Profile from "./Profile";
import Exam from "../Exam";
import ViewMarks from "./ViewMarks";
import Attendance from "./Attendance";
import Feedback from "./Feedback";
import DashboardShell from "../../components/DashboardShell";
import Loading from "../../components/Loading";
import { useNavigate, useLocation } from "react-router-dom";

const MENU_ITEMS = [
  { id: "home", label: "Home", icon: FiHome, component: null },
  { id: "timetable", label: "Timetable", icon: FiClock, component: Timetable },
  { id: "material", label: "Materials", icon: FiFolder, component: Material },
  { id: "notice", label: "Notices", icon: FiBell, component: Notice },
  { id: "exam", label: "Exams", icon: FiCalendar, component: Exam },
  { id: "marks", label: "Marks", icon: FiAward, component: ViewMarks },
  { id: "attendance", label: "Attendance", icon: FiCheckSquare, component: Attendance },
  { id: "feedback", label: "Feedback", icon: FiMessageSquare, component: Feedback },
];

const Home = () => {
  const [selectedMenu, setSelectedMenu] = useState("home");
  const [profileData, setProfileData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const userToken = localStorage.getItem("userToken");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserDetails = async () => {
      setIsLoading(true);
      try {
        const response = await axiosWrapper.get(`/student/my-details`, {
          headers: { Authorization: `Bearer ${userToken}` },
        });
        if (response.data.success) {
          setProfileData(response.data.data);
          dispatch(setUserData(response.data.data));
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        console.error(error);
        toast.error(
          error.response?.data?.message || "Error fetching user details"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserDetails();
  }, [dispatch, userToken]);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const pathMenuId = urlParams.get("page") || "home";
    const validMenu = MENU_ITEMS.find((item) => item.id === pathMenuId);
    setSelectedMenu(validMenu ? validMenu.id : "home");
  }, [location.search]);

  const handleMenuClick = (menuId) => {
    setSelectedMenu(menuId);
    navigate(`/student?page=${menuId}`);
  };

  const renderContent = () => {
    if (isLoading) return <Loading />;

    if (selectedMenu === "home" && profileData) {
      return <Profile profileData={profileData} />;
    }

    const MenuItem = MENU_ITEMS.find(
      (item) => item.id === selectedMenu
    )?.component;

    return MenuItem && <MenuItem />;
  };

  return (
    <>
      <DashboardShell
        menuItems={MENU_ITEMS}
        selectedId={selectedMenu}
        onSelect={handleMenuClick}
      >
        {renderContent()}
      </DashboardShell>
      <Toaster position="bottom-center" />
    </>
  );
};

export default Home;
