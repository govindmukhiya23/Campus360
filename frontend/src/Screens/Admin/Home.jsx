import React, { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import {
  FiHome,
  FiUsers,
  FiUserCheck,
  FiGitBranch,
  FiBell,
  FiCalendar,
  FiBookOpen,
  FiShield,
  FiClipboard,
  FiMessageSquare,
} from "react-icons/fi";
import Notice from "../Notice";
import Student from "./Student";
import Faculty from "./Faculty";
import Subjects from "./Subject";
import Admin from "./Admin";
import Branch from "./Branch";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Profile from "./Profile";
import Exam from "../Exam";
import FeedbackManagement from "./FeedbackManagement";
import FeedbackFormManagement from "./FeedbackFormManagement";
import DashboardShell from "../../components/DashboardShell";
import Loading from "../../components/Loading";
import { useNavigate, useLocation } from "react-router-dom";

const MENU_ITEMS = [
  { id: "home", label: "Home", icon: FiHome, component: Profile },
  { id: "student", label: "Students", icon: FiUsers, component: Student },
  { id: "faculty", label: "Faculty", icon: FiUserCheck, component: Faculty },
  { id: "branch", label: "Branches", icon: FiGitBranch, component: Branch },
  { id: "notice", label: "Notices", icon: FiBell, component: Notice },
  { id: "exam", label: "Exams", icon: FiCalendar, component: Exam },
  { id: "subjects", label: "Subjects", icon: FiBookOpen, component: Subjects },
  { id: "admin", label: "Admins", icon: FiShield, component: Admin },
  { id: "feedback-forms", label: "Feedback forms", icon: FiClipboard, component: FeedbackFormManagement },
  { id: "feedback", label: "Feedback results", icon: FiMessageSquare, component: FeedbackManagement },
];

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedMenu, setSelectedMenu] = useState("home");
  const [profileData, setProfileData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const userToken = localStorage.getItem("userToken");

  useEffect(() => {
    const fetchUserDetails = async () => {
      setIsLoading(true);
      try {
        const response = await axiosWrapper.get(`/admin/my-details`, {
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
    navigate(`/admin?page=${menuId}`);
  };

  const renderContent = () => {
    if (isLoading) return <Loading />;

    const MenuItem = MENU_ITEMS.find(
      (item) => item.id === selectedMenu
    )?.component;

    if (selectedMenu === "home" && profileData) {
      return <Profile profileData={profileData} />;
    }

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
