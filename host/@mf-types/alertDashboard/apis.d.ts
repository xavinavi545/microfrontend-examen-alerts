
    export type RemoteKeys = 'alertDashboard/AlertViewer';
    type PackageType<T> = T extends 'alertDashboard/AlertViewer' ? typeof import('alertDashboard/AlertViewer') :any;