import { FaTriangleExclamation } from "react-icons/fa6";

import CodeTerminal from "@/components/archives/reader/CodeTerminal";

export default function FormatUsbDriveArticle() {
  return (
    <div className='space-y-10 text-base leading-relaxed text-foreground sm:text-lg'>
      {/* Security warning */}

      <div role='note' className='border border-warning/40 bg-warning/5 p-5'>
        <div className='mb-3 flex items-center gap-3 font-sharetech text-sm tracking-widest text-warning'>
          <FaTriangleExclamation aria-hidden='true' />
          WARNING // DESTRUCTIVE_OPERATION
        </div>

        <p className='text-sm leading-relaxed text-foreground'>
          Formatting a USB drive will erase its existing data. Back up all
          important files before proceeding. Always verify the device name
          before executing any destructive command.
        </p>

        <p className='mt-3 text-sm leading-relaxed text-muted'>
          The device paths used in this article are examples. Replace them with
          the correct paths for your USB drive. Selecting the wrong device may
          result in permanent data loss.
        </p>
      </div>

      {/* 01 — Identify the USB drive */}

      <section className='space-y-4'>
        <h2 id='arc-001-section-1' className='text-2xl font-bold text-primary'>
          1. Identify the USB Drive
        </h2>

        <p>
          First, list all block devices and identify which one is your USB
          drive.
        </p>

        <CodeTerminal
          language='bash'
          code='lsblk -o NAME,LABEL,SIZE,RM,MODEL,TRAN,MOUNTPOINTS'
        />

        <p>
          Check the device name, storage capacity, model and transport type to
          ensure that you have selected the correct device.
        </p>

        <p>
          In this example, we will use{" "}
          <code className='text-secondary'>/dev/sdc</code> as the USB drive.
        </p>
      </section>

      {/* 02 — Unmount the USB drive */}

      <section className='space-y-4'>
        <h2 id='arc-001-section-2' className='text-2xl font-bold text-primary'>
          2. Unmount the USB Drive
        </h2>

        <p>
          Before formatting, make sure that all mounted partitions on the USB
          drive are unmounted.
        </p>

        <CodeTerminal language='bash' code='sudo umount /dev/sdc1' />

        <p>
          Repeat this operation for each mounted partition belonging to the USB
          drive.
        </p>
      </section>

      {/* 03 — Clean existing signatures */}

      <section className='space-y-4'>
        <h2 id='arc-001-section-3' className='text-2xl font-bold text-primary'>
          3. Clean Existing Signatures
        </h2>

        <p>
          Remove existing filesystem and partition table signatures from the USB
          drive.
        </p>

        <CodeTerminal language='bash' code='sudo wipefs -a /dev/sdc' />

        <p className='text-warning'>
          Verify the device path again before executing this command.
        </p>
      </section>

      {/* 04 — Create a partition table */}

      <section className='space-y-4'>
        <h2 id='arc-001-section-4' className='text-2xl font-bold text-primary'>
          4. Create a Partition Table
        </h2>

        <p>
          Create a new MBR partition table for compatibility with a wide range
          of devices.
        </p>

        <CodeTerminal
          language='bash'
          code='sudo parted /dev/sdc mklabel msdos'
        />

        <p>
          Then create a primary partition using the available storage space.
        </p>

        <CodeTerminal
          language='bash'
          code='sudo parted -a optimal /dev/sdc mkpart primary fat32 1MiB 100%'
        />

        <p>Verify that the new partition has been created successfully.</p>

        <CodeTerminal language='bash' code='lsblk /dev/sdc' />
      </section>

      {/* 05 — Format the USB drive */}

      <section className='space-y-4'>
        <h2 id='arc-001-section-5' className='text-2xl font-bold text-primary'>
          5. Format the USB Drive
        </h2>

        <p>
          Format the newly created partition using FAT32, a filesystem supported
          by most operating systems and electronic devices.
        </p>

        <CodeTerminal language='bash' code='sudo mkfs.vfat -F 32 /dev/sdc1' />

        <p>
          Keep in mind that FAT32 does not support individual files of 4 GiB or
          larger.
        </p>
      </section>

      {/* 06 — Set a label */}

      <section className='space-y-4'>
        <h2 id='arc-001-section-6' className='text-2xl font-bold text-primary'>
          6. Set a Label
        </h2>

        <p>
          Give your USB drive a friendly name to make it easier to identify.
        </p>

        <CodeTerminal language='bash' code='sudo fatlabel /dev/sdc1 PENDRIVE' />
      </section>

      {/* 07 — Verify the result */}

      <section className='space-y-4'>
        <h2 id='arc-001-section-7' className='text-2xl font-bold text-primary'>
          7. Verify the Result
        </h2>

        <p>Finally, verify the filesystem, label and partition information.</p>

        <CodeTerminal language='bash' code='lsblk -f /dev/sdc' />

        <p>
          Once the operation is complete, safely reconnect the USB drive or
          mount the new partition.
        </p>
      </section>

      {/* Operation completed */}

      <div className='border border-primary/30 bg-primary/5 p-5'>
        <p className='font-sharetech text-sm tracking-widest text-primary'>
          &gt; OPERATION_COMPLETED_
        </p>

        <p className='mt-3 text-sm text-muted'>
          Your USB drive is now ready to use if all commands completed
          successfully.
        </p>
      </div>
    </div>
  );
}
