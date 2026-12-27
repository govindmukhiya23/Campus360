import React from "react";
import ProfileView from "../../components/ProfileView";

const formatDate = (dateString) =>
  dateString
    ? new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—";

const Profile = ({ profileData }) => {
  if (!profileData) return null;

  return (
    <ProfileView
      profileData={profileData}
      subtitle={`${profileData.designation}${
        profileData.isSuperAdmin ? " · Super Admin" : ""
      }`}
      idLabel="Employee ID"
      idValue={profileData.employeeId}
      extraFields={[
        { label: "Joining date", value: formatDate(profileData.joiningDate) },
        {
          label: "Salary",
          value: `₹${Number(profileData.salary || 0).toLocaleString()}`,
          mono: true,
        },
        { label: "Status", value: profileData.status, capitalize: true },
        {
          label: "Role",
          value: profileData.isSuperAdmin ? "Super Admin" : "Admin",
        },
      ]}
    />
  );
};

export default Profile;
