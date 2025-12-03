package main

import (
	"backend/internal/platform/database"
	"log"
)

func main() {
	dbHost := "localhost"
	dbUser := "postgres"
	dbPass := "54175369"
	dbName := "go_notes_app"
	sslMode := "disable"

	db, err := database.NewConnection(dbHost, dbUser, dbPass, dbName, sslMode)

	if err != nil {
		log.Fatalf("failed to initial database %s", err)
	}

	defer db.Close()

	log.Println("✅ Success to connecting posetgreql database")
}
