import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { disableSidePanel } from "../../utils/Redux/appSlice";

const VideoPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(disableSidePanel());
  },[]);

  return <div>VideoPage</div>;
};

export default VideoPage;
