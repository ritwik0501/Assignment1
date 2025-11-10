import {Router} from "express"
import noteRoute from "./notesroute.ts"
import userRoute from "./userroute.ts"
import { validateRequest } from "../middleware/validateRequest.ts";
import {  notesSchema } from "../validation/schema.ts";
const route=Router();

route.use("/note",validateRequest(notesSchema),noteRoute);
route.use("/notes",validateRequest(notesSchema),noteRoute);
route.use("/auth",userRoute);

export default route;
