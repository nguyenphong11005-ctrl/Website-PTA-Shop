import { useRoutes } from "react-router";
import { routes } from "../../../routes";


function AllRoute() {
  const elements = useRoutes(routes)
  return(
    <>
      {elements}
    </>
  )
}
export default AllRoute;