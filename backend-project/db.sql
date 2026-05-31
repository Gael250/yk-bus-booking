    
CREATE DATABASE IF NOT EXISTS y_bus_booking;
USE y_bus_booking;

CREATE TABLE IF NOT EXISTS yk_users (
    User_id     INT AUTO_INCREMENT PRIMARY KEY,
    Username    VARCHAR(100)  NOT NULL,
    Password    VARCHAR(255)  NOT NULL,
    UserRole    VARCHAR(100)  NOT NULL
);

CREATE TABLE IF NOT EXISTS yk_buses (
    Bus_id      INT  AUTO_INCREMENT  PRIMARY KEY,
    PlateNumber INT(11)         NOT NULL,
    TotalSeats  INT(11)         NOT NULL,
    BusType     VARCHAR(100)    NOT NULL
);

CREATE TABLE IF NOT EXISTS yk_schedule (
    Schedule_id             INT  AUTO_INCREMENT PRIMARY KEY,
    Bus_id                  INT(11)         NOT NULL ,
    RouteName               VARCHAR(100)    NOT NULL,
    DeparturePoint          VARCHAR(100)    NOT NULL,
    Destination             VARCHAR(100)    NOT NULL,
    DepartureTime           TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    EstimatedArrivalTime    TIME            NOT NULL,
    TicketPrice             DECIMAL(10,2)   NOT NULL,
    ScheduleStatus          VARCHAR(100)    NOT NULL,
    FOREIGN KEY (Bus_id) REFERENCES yk_buses(Bus_id)
);

CREATE TABLE IF NOT EXISTS yk_bookings (
    Booking_id      INT  AUTO_INCREMENT PRIMARY KEY,
    Schedule_id     INT(11)        NOT NULL,
    User_id         INT(11)        NOT NULL,
    PassengerName   VARCHAR(100)   NOT NULL,
    PassengerGender VARCHAR(100)   NOT NULL,
    PassengerPhone  INT(20)        NOT NULL,
    SeatNumber      INT(11)        NOT NULL,
    PaymentStatus   DECIMAL(10,2)  NOT NULL,
    BookingDate     DATE           NOT NULL,
    FOREIGN KEY (Schedule_id) REFERENCES yk_schedule(Schedule_id)
);
