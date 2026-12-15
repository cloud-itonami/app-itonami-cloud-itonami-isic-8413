import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateComplaint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complaintType: {
      displayName: 'ComplaintType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filedDate: {
      displayName: 'FiledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOpen: {
      displayName: 'IsOpen';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Increases the escalation level of a compliance complaint and notifies the governor.
   */
  export interface Params {
    readonly complaintType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOpen?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increases the escalation level of a compliance complaint and notifies the governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateComplaint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateComplaint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increases the escalation level of a compliance complaint and notifies the governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complaintType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} escalationLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filedDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOpen]
 * @param {ActionParam.PrimitiveType<"double">} [severityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateComplaint extends ActionDefinition<escalateComplaint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateComplaint';
    description: 'Increases the escalation level of a compliance complaint and notifies the governor.';
    displayName: 'Escalate Complaint';
    modifiedEntities: {
      ComplianceComplaint: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateComplaint.ParamsDefinition;
    rid: 'ri.action.escalate-complaint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-complaint';

    signatures: escalateComplaint.Signatures;
  };
  apiName: 'escalateComplaint';
  type: 'action';
  unsanitizedApiName: 'escalate-complaint';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateComplaint: escalateComplaint = {
  apiName: 'escalateComplaint',
  type: 'action',
  unsanitizedApiName: 'escalate-complaint',
  osdkMetadata: $osdkMetadata,
};
