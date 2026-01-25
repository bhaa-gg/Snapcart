/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import React from 'react'
import { CustomIDeliveryAssignment } from '../Home/deliveryBoy-dash-board'
import { Button } from './button'

type AssignmentCardProps = {
  assignment: CustomIDeliveryAssignment
  loadingAccept: boolean
  handleAccept: (id: string) => void
  handleReject: (id: string) => void
}
const AssignmentCard = ({ assignment, handleAccept, loadingAccept }: AssignmentCardProps) => {
  return (
    <div className="p-5 bg-white rounded-xl shadow  border">
      <p className="text-gray-800">
        <b>Order ID</b> #{assignment?.order?._id.toString().slice(-6)} ({assignment?.order?.status})
      </p>
      <p className="text-gray-600 max-w-2xl">{assignment?.order?.address?.fullAddress}</p>
      <div className="grid md:grid-cols-2 gap-3 mt-4">
        <Button
          loading={loadingAccept}
          disabled={loadingAccept}
          onClick={() => handleAccept(assignment?._id.toString())}
          className="cursor-pointer active:scale-95 hover:scale-105 transition-all"
          variant="default"
        >
          Accept
        </Button>
        <Button
          className="cursor-pointer active:scale-95 hover:scale-105 transition-all"
          variant="destructive"
        >
          Reject
        </Button>
      </div>
    </div>
  )
}

export default AssignmentCard
