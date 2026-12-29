export class BaseRepository {
  async save() {
    throw new Error("save() must be implemented");
  }

  async findById() {
    throw new Error("findById() must be implemented");
  }

  async findAll() {
    throw new Error("findAll() must be implemented");
  }
}
