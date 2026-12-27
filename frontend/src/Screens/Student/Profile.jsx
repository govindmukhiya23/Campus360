import React from "react";
import ProfileView from "../../components/ProfileView";

const Profile = ({ profileData }) => {
  if (!profileData) return null;

  return (
    <ProfileView
      profileData={profileData}
      subtitle={profileData.branchId?.name}
      idLabel="Enrollment No"
      idValue={profileData.enrollmentNo}
      extraFields={[
        { label: "Semester", value: `Semester ${profileData.semester}`, mono: true },
        { label: "Status", value: profileData.status, capitalize: true },
      ]}
    />
  );
};

export default Profile;
