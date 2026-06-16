/**
 * LoginService handler
 */
module.exports = class LoginService extends cds.ApplicationService {

  async init() {
    this.on('ping', () => 'pong')
    return super.init()
  }

}
