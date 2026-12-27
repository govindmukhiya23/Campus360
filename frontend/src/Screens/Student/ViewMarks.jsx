import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axiosWrapper from "../../utils/AxiosWrapper";
import Heading from "../../components/Heading";
import NoData from "../../components/NoData";
import { useSelector } from "react-redux";

const MarksCard = ({ title, items, loading }) => (
  <div className="bg-card border border-[rgba(31,27,22,0.08)] rounded-xl p-6">
    <h2 className="text-base font-medium text-ink pb-3 mb-4 border-b border-[rgba(31,27,22,0.08)]">
      {title}
    </h2>
    {loading ? (
      <p className="text-sm text-ink-muted py-6">Loading...</p>
    ) : items.length > 0 ? (
      <div className="divide-y divide-[rgba(31,27,22,0.06)]">
        {items.map((mark) => (
          <div
            key={mark._id}
            className="py-3 flex justify-between items-center gap-4"
          >
            <div>
              <p className="text-sm font-medium text-ink">
                {mark.subjectId?.name || "Subject"}
              </p>
              <p className="text-xs text-ink-muted mt-0.5">
                {mark.examId?.name || "Exam"}
              </p>
            </div>
            <div className="text-right font-mono tabular-nums">
              <span className="text-base font-medium text-cobalt">
                {mark.marksObtained}
              </span>
              <span className="text-xs text-ink-muted ml-1">
                / {mark.examId?.totalMarks ?? "—"}
              </span>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <NoData title={`No ${title.toLowerCase()} recorded`} />
    )}
  </div>
);

const ViewMarks = () => {
  const userData = useSelector((state) => state.userData);
  const [dataLoading, setDataLoading] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState(
    userData?.semester || 1
  );
  const [marks, setMarks] = useState([]);
  const userToken = localStorage.getItem("userToken");

  const fetchMarks = async (semester) => {
    setDataLoading(true);
    try {
      const response = await axiosWrapper.get(
        `/marks/student?semester=${semester}`,
        {
          headers: { Authorization: `Bearer ${userToken}` },
        }
      );

      if (response.data.success) {
        setMarks(response.data.data);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching marks");
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    fetchMarks(userData?.semester || 1);
  }, []);

  const handleSemesterChange = (e) => {
    const semester = e.target.value;
    setSelectedSemester(semester);
    fetchMarks(semester);
  };

  const midTermMarks = marks.filter((mark) => mark.examId?.examType === "mid");
  const endTermMarks = marks.filter((mark) => mark.examId?.examType === "end");

  return (
    <div>
      <Heading
        title="Marks"
        subtitle="Mid-term and end-term examination scores"
        action={
          <div className="flex items-center gap-2">
            <label className="text-sm text-ink-secondary">Semester</label>
            <select
              value={selectedSemester || ""}
              onChange={handleSemesterChange}
              className="h-9 px-3 text-sm bg-card border border-[rgba(31,27,22,0.12)] rounded-lg text-ink focus:outline-none focus:ring-2 focus:ring-cobalt"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MarksCard
          title="Mid-term marks"
          items={midTermMarks}
          loading={dataLoading}
        />
        <MarksCard
          title="End-term marks"
          items={endTermMarks}
          loading={dataLoading}
        />
      </div>
    </div>
  );
};

export default ViewMarks;
