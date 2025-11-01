import api from "./api";

const CrudService = {
  async getUser() {
    try {
      const data = await api.get("/users"); 
      return data; 
    } catch (er) {
      console.log(er);
      throw er; 
    }
  },
};

export default CrudService;
