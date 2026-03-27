import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table" 

const EventTable = () => {
  const inscriptions = [
    { participant: "Marie Dubois", email: "marie.dubois@email.com", evenement: "Conférence Tech 2026", date: "15/03/2026", statut: "Confirmé" },
    { participant: "Jean Martin", email: "jean.martin@email.com", evenement: "Conférence Tech 2026", date: "16/03/2026", statut: "Confirmé" },
    { participant: "Sophie Laurent", email: "sophie.laurent@email.com", evenement: "Conférence Tech 2026", date: "18/03/2026", statut: "En attente" },
    { participant: "Pierre Bernard", email: "pierre.bernard@email.com", evenement: "Atelier Design UX/UI", date: "10/03/2026", statut: "Confirmé" },
    { participant: "Isabelle Petit", email: "isabelle.petit@email.com", evenement: "Atelier Design UX/UI", date: "12/03/2026", statut: "Confirmé" },
  ];

  return (
    <div className="w-full">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-b">
            <TableHead className="py-4 text-gray-600 font-semibold">Participant</TableHead>
            <TableHead className="py-4 text-gray-600 font-semibold">Événement</TableHead>
            <TableHead className="py-4 text-gray-600 font-semibold">Date d'inscription</TableHead>
            <TableHead className="py-4 text-gray-600 font-semibold text-right">Statut</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inscriptions.map((row, index) => (
            <TableRow key={index} className="border-b last:border-0">
              {/* العمود الأول: الاسم والايميل */}
              <TableCell className="py-4">
                <div className="font-bold text-gray-900">{row.participant}</div>
                <div className="text-sm text-gray-500">{row.email}</div>
              </TableCell>

              {/* العمود الثاني: اسم الايفينت */}
              <TableCell className="py-4 text-gray-700">
                {row.evenement}
              </TableCell>

              {/* العمود الثالث: التاريخ */}
              <TableCell className="py-4 text-gray-700">
                {row.date}
              </TableCell>

              <TableCell className="py-4 text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  row.statut === "Confirmé" 
                    ? "bg-green-100 text-green-700 border border-green-200" 
                    : "bg-yellow-100 text-yellow-700 border border-yellow-200"
                }`}>
                  {row.statut}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default EventTable