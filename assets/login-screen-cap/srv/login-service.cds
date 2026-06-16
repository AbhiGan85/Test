/**
 * Minimal Login Service
 * Serves as the CAP backend for the login screen.
 * Authentication is delegated to SAP Cloud Identity Services (IAS).
 */
service LoginService @(path: '/login') {

  /**
   * Health check action — verifies the service is running.
   */
  action ping() returns String;

}
