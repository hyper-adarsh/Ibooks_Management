import * as signalR from "@microsoft/signalr";

const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5000/orderHub")
  .withAutomaticReconnect()
  .build();

export default connection;