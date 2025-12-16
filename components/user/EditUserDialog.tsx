'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog,  DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,  } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EditUserName } from "./EditUserName";
import { EditUserPassword } from "./EditUserPassword";
import { Edit } from "lucide-react";
 const EditUserDialog = () => {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant='outline'><Edit /> Edit Account</Button>
        </DialogTrigger>

        <DialogContent className='sm:max-w-[425px]'>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
          </DialogHeader>

          {/* Tabs */}
          <Tabs defaultValue='name' className='w-full'>
            <TabsList className='grid w-full grid-cols-2'>
              <TabsTrigger value='name'>Name</TabsTrigger>
              <TabsTrigger value='password'>Password</TabsTrigger>
            </TabsList>

            <TabsContent value='name' className='mt-4'>
            <EditUserName />
            </TabsContent>

            <TabsContent value='password' className='mt-4'>
              <EditUserPassword />
            </TabsContent>
          </Tabs>


        </DialogContent>
      </form>
    </Dialog>
  );
};

export default EditUserDialog;